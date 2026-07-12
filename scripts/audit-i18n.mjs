import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const sourcePath = path.join(root, "src", "legacy-client-app.js");
const countriesPath = path.join(root, "src", "data", "countries.js");
const menuDataPath = path.join(root, "src", "data", "menuItems.js");
const translationsPath = path.join(root, "src", "data", "translations", "index.js");
const templatePath = path.join(root, "src", "legacy-template.html");
const adminSourceFiles = [
  ...(fs.existsSync(path.join(root, "src", "admin"))
    ? fs.readdirSync(path.join(root, "src", "admin"), { recursive: true })
      .filter(file => /\.(vue|js|ts)$/.test(String(file)))
      .map(file => path.join(root, "src", "admin", file))
    : []),
  ...(fs.existsSync(path.join(root, "src", "shared"))
    ? fs.readdirSync(path.join(root, "src", "shared"), { recursive: true })
      .filter(file => /\.(vue|js|ts)$/.test(String(file)))
      .map(file => path.join(root, "src", "shared", file))
    : [])
].filter(file => fs.existsSync(file));
const styleFiles = [
  path.join(root, "src", "styles", "base.css"),
  path.join(root, "src", "styles", "components.css"),
  path.join(root, "src", "styles", "layout.css"),
  path.join(root, "src", "styles", "responsive.css"),
  path.join(root, "src", "styles", "tokens.css"),
  path.join(root, "src", "styles.css")
].filter(file => fs.existsSync(file));
const outputDir = path.join(root, "reports");
const jsonReportPath = path.join(outputDir, "i18n-audit-report.json");
const markdownReportPath = path.join(outputDir, "i18n-audit-report.md");

const source = fs.readFileSync(sourcePath, "utf8");
const countrySource = fs.existsSync(countriesPath) ? fs.readFileSync(countriesPath, "utf8") : source;
const menuSource = fs.existsSync(menuDataPath) ? fs.readFileSync(menuDataPath, "utf8") : source;
const translationSource = fs.existsSync(translationsPath) ? fs.readFileSync(translationsPath, "utf8") : source;
const template = fs.readFileSync(templatePath, "utf8");

function objectRangeAfter(marker, text = source) {
  const start = text.indexOf(marker);
  if (start < 0) throw new Error(`Marker not found: ${marker}`);
  const brace = text.indexOf("{", start);
  let depth = 0;
  let end = -1;
  let quote = null;
  let escaped = false;
  for (let i = brace; i < text.length; i += 1) {
    const char = text[i];
    if (quote) {
      if (escaped) {
        escaped = false;
      } else if (char === "\\") {
        escaped = true;
      } else if (char === quote) {
        quote = null;
      }
      continue;
    }
    if (char === '"' || char === "'" || char === "`") {
      quote = char;
      continue;
    }
    if (char === "{") depth += 1;
    if (char === "}") {
      depth -= 1;
      if (depth === 0) {
        end = i + 1;
        break;
      }
    }
  }
  if (end < 0) throw new Error(`Could not parse object after: ${marker}`);
  return { start, brace, end, objectText: text.slice(brace, end) };
}

function objectAfter(marker, text = source, context = {}) {
  const range = objectRangeAfter(marker, text);
  const contextKeys = Object.keys(context);
  const contextValues = Object.values(context);
  return {
    objectText: range.objectText,
    start: range.start,
    end: range.end,
    value: Function(...contextKeys, `return (${range.objectText})`)(...contextValues)
  };
}

function arrayAfter(marker, text = source, context = {}) {
  const start = text.indexOf(marker);
  if (start < 0) throw new Error(`Marker not found: ${marker}`);
  const bracket = text.indexOf("[", start);
  let depth = 0;
  let end = -1;
  let quote = null;
  let escaped = false;
  for (let i = bracket; i < text.length; i += 1) {
    const char = text[i];
    if (quote) {
      if (escaped) {
        escaped = false;
      } else if (char === "\\") {
        escaped = true;
      } else if (char === quote) {
        quote = null;
      }
      continue;
    }
    if (char === '"' || char === "'" || char === "`") {
      quote = char;
      continue;
    }
    if (char === "[") depth += 1;
    if (char === "]") {
      depth -= 1;
      if (depth === 0) {
        end = i + 1;
        break;
      }
    }
  }
  if (end < 0) throw new Error(`Could not parse array after: ${marker}`);
  const contextKeys = Object.keys(context);
  const contextValues = Object.values(context);
  return Function(...contextKeys, `return (${text.slice(bracket, end)})`)(...contextValues);
}

function stripObjectAfter(text, marker) {
  const start = text.indexOf(marker);
  if (start < 0) return text;
  const parsed = objectRangeAfter(marker, text);
  return text.slice(0, start) + text.slice(parsed.end);
}

function lineNumberAt(text, index) {
  return text.slice(0, index).split(/\r?\n/).length;
}

function keySuggestion(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Za-z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .slice(0, 5)
    .map((part, index) => index === 0
      ? part.toLowerCase()
      : `${part.charAt(0).toUpperCase()}${part.slice(1).toLowerCase()}`)
    .join("") || "textKey";
}

const translationsRoot = objectAfter("translations =", translationSource).value;
const translations = {
  ...translationsRoot,
};
const translationAssignmentRegex = /translations\.([a-z]{2})\s*=/g;
let assignmentMatch;
while ((assignmentMatch = translationAssignmentRegex.exec(translationSource))) {
  const lang = assignmentMatch[1];
  translations[lang] = objectAfter(`translations.${lang} =`, translationSource, { translations }).value;
}
if (translationSource.includes("generatedInterfaceTranslations =")) {
  const generatedInterfaceTranslations = objectAfter("generatedInterfaceTranslations =", translationSource).value;
  Object.entries(generatedInterfaceTranslations).forEach(([lang, copy]) => {
    translations[lang] = { ...(translations.en || {}), ...copy, __uiReady: true };
  });
}

const countries = {
  ...objectAfter("baseCountries =", countrySource).value,
  ...objectAfter("worldCountryFallback =", countrySource).value
};
const localizedCountryOverrides = objectAfter("localizedCountryOverrides =", countrySource).value;
Object.entries(localizedCountryOverrides).forEach(([code, override]) => {
  if (countries[code]) countries[code] = { ...countries[code], ...override };
});
const countrySpeechLocales = objectAfter("countrySpeechLocales =", countrySource).value;
const independentCountryCodes = source
  .match(/independentCountryCodes = (?:new Set\("([^"]+)"\.split|createCountryCodeSet\("([^"]+)")/).slice(1).find(Boolean)
  .split(",");
const approvedExperienceLangs = source
  .match(/approvedExperienceLangs = new Set\(\[([^\]]+)\]\)/)[1]
  .match(/"([^"]+)"/g)
  .map(value => value.replaceAll('"', ""));

const approved = new Set(approvedExperienceLangs);
const baseKeys = Object.keys(translations.en || {}).sort();
const translationCompleteness = approvedExperienceLangs
  .map(lang => {
    const dictionary = translations[lang] || translations.en || {};
    const dynamicFromEnglish = !translations[lang] && lang !== "en";
    return {
    language: lang,
    source: dynamicFromEnglish ? "dynamic-from-en" : "manual",
    missingKeys: baseKeys.filter(key => !(key in dictionary)),
    extraKeys: Object.keys(dictionary).filter(key => !baseKeys.includes(key) && !["__ready", "__uiReady", "__menuReady"].includes(key)).sort()
    };
  });

const menuItems = arrayAfter("menuItems =", menuSource);
const staticMenuCopies = {
  en: objectAfter("englishMenuCopy =", menuSource).value,
  fr: objectAfter("frenchMenuCopy =", menuSource).value,
  it: objectAfter("italianMenuCopy =", menuSource).value,
  ...objectAfter("generatedMenuCopies =", menuSource).value
};
const menuCoverage = approvedExperienceLangs.map(lang => {
  const missing = [];
  for (const item of menuItems) {
    const text = staticMenuCopies[lang]?.[item.id]?.text || item.texts?.[lang];
    const ingredients = staticMenuCopies[lang]?.[item.id]?.ingredients || item.ingredients?.[lang];
    for (const field of ["name", "description", "pairing", "intolerance"]) {
      if (!text?.[field] || (lang !== "en" && text[field] === item.texts?.en?.[field])) {
        missing.push(`${item.id}.text.${field}`);
      }
    }
    if (!ingredients || !Object.keys(ingredients).length) {
      missing.push(`${item.id}.ingredients`);
    }
  }
  return {
    language: lang,
    source: staticMenuCopies[lang] ? "static-menu-copy" : "inline-menu-copy",
    missing
  };
});

function resolveLanguage(code) {
  const speechLang = countrySpeechLocales[code]?.split("-")[0]?.toLowerCase();
  const countryLang = countries[code]?.lang?.toLowerCase();
  if (speechLang && approved.has(speechLang)) return speechLang;
  if (countryLang && approved.has(countryLang)) return countryLang;
  return "en";
}

const localeChecks = independentCountryCodes.map(code => {
  const country = countries[code] || {};
  const language = resolveLanguage(code);
  return {
    country: code,
    label: country.label || code,
    language,
    currency: country.currency || "USD",
    status: approved.has(language) ? "ok" : "invalid-language"
  };
});

let operationalSource = source;
[
  "const translations =",
  "const worldCountryFallback =",
  "const localizedCountryOverrides =",
  "const countrySpeechLocales ="
].forEach(marker => {
  operationalSource = stripObjectAfter(operationalSource, marker);
});
operationalSource = operationalSource.replace(/translations\.[a-z]{2}\s*=\s*\{[\s\S]*?\};/g, "");

const hardcodedFindings = [];
const portugueseRiskTerms = [
  "Chamar garçom", "Pagar conta", "Ouvir cardápio", "Finalizar pedido",
  "Enviar pedido", "Pedidos, mesas", "Cardápio disponível", "Garçom 10",
  "Microfone indisponível", "Áudio indisponível", "Parabéns", "Resgatar prêmio",
  "Fechar vídeo", "Encerrar pedido", "Conta atual", "Mesa"
];

for (const term of portugueseRiskTerms) {
  let index = operationalSource.indexOf(term);
  while (index >= 0) {
    hardcodedFindings.push({
      file: "src/legacy-client-app.js",
      line: lineNumberAt(operationalSource, index),
      text: term,
      suggestedKey: keySuggestion(term),
      expectedLanguage: "active resolved language or en fallback",
      type: "hardcoded-visible-text"
    });
    index = operationalSource.indexOf(term, index + term.length);
  }
}

const htmlTextRegex = />([^<>]*[A-Za-zÀ-ÿ][^<>]*)</g;
let match;
while ((match = htmlTextRegex.exec(template))) {
  const text = match[1].trim();
  if (!text || ["Sabor & Arte", "ESFERA", "Backoffice", "País/Country", "Brasil", "EN", "US$ 0.00", "YouTube video player"].includes(text)) continue;
  const tagStart = template.lastIndexOf("<", match.index);
  const tagEnd = template.indexOf(">", tagStart);
  const openingTag = template.slice(tagStart, tagEnd + 1);
  if (openingTag.includes("data-i18n=")) continue;
  if (/^[×0-9\s.]+$/.test(text)) continue;
  hardcodedFindings.push({
    file: "src/legacy-template.html",
    line: lineNumberAt(template, match.index),
    text,
    suggestedKey: keySuggestion(text),
    expectedLanguage: "active resolved language or en fallback",
    type: "html-visible-text-without-data-i18n"
  });
}

for (const file of styleFiles) {
  const css = fs.readFileSync(file, "utf8");
  const cssContentRegex = /content:\s*["']([^"']+)["']/g;
  while ((match = cssContentRegex.exec(css))) {
    const text = match[1].trim();
    if (!/[A-Za-zÀ-ÿ]{2,}/.test(text)) continue;
    hardcodedFindings.push({
      file: path.relative(root, file).replaceAll("\\", "/"),
      line: lineNumberAt(css, match.index),
      text,
      suggestedKey: keySuggestion(text),
      expectedLanguage: "active resolved language or en fallback",
      type: "css-content-visible-text"
    });
  }
}

const directDictionaryAccess = [];
const directAccessRegex = /translations\[lang\](?:\.|\[[^\]]+\])/g;
while ((match = directAccessRegex.exec(operationalSource))) {
  const accessWindow = operationalSource.slice(match.index, match.index + 80);
  if (/^translations\[lang\]\.__(?:ready|uiReady|menuReady)/.test(accessWindow)) continue;
  if (accessWindow.startsWith("translations[lang]?.[key]")) continue;
  directDictionaryAccess.push({
    file: "src/legacy-client-app.js",
    line: lineNumberAt(operationalSource, match.index),
    text: match[0],
    suggestedKey: "Use translateKey(...) or getTranslator(...)",
    expectedLanguage: "active resolved language or en fallback",
    type: "direct-dictionary-access"
  });
}

const forbiddenRawDataBindings = [
  { pattern: /\{\{\s*product\.name\s*\}\}/g, suggestion: "Use getProductName(product)" },
  { pattern: /\{\{\s*item\.name\s*\}\}/g, suggestion: "Use item.displayName from localizeCommandItem(...)" },
  { pattern: /\{\{\s*category\.name\s*\}\}/g, suggestion: "Use getCategoryLabel(category)" },
  { pattern: /\{\{\s*pendingProduct\.value\?\.name\s*\}\}/g, suggestion: "Use getProductName(pendingProduct.value)" },
  { pattern: /\{\{\s*pendingCategory\.value\?\.name\s*\}\}/g, suggestion: "Use getCategoryLabel(pendingCategory.value)" }
];

for (const file of adminSourceFiles) {
  const content = fs.readFileSync(file, "utf8");
  const relativeFile = path.relative(root, file).replaceAll("\\", "/");
  for (const rule of forbiddenRawDataBindings) {
    let rawMatch;
    while ((rawMatch = rule.pattern.exec(content))) {
      hardcodedFindings.push({
        file: relativeFile,
        line: lineNumberAt(content, rawMatch.index),
        text: rawMatch[0],
        suggestedKey: rule.suggestion,
        expectedLanguage: "active resolved language or en fallback",
        type: "raw-data-binding-without-i18n-resolver"
      });
    }
  }
  const templateStringRegex = />\s*([^<>{}\n]*\p{L}[^<>{}\n]*)\s*</gu;
  let templateMatch;
  while ((templateMatch = templateStringRegex.exec(content))) {
    const text = templateMatch[1].trim();
    if (!text || text.length < 2) continue;
    if (["ESFERA", "Backoffice"].includes(text)) continue;
    if (/[<>=&|?:]/.test(text)) continue;
    if (/^[×x0-9\s.·:/-]+$/.test(text)) continue;
    if (/^\{\{.*\}\}$/.test(text)) continue;
    const near = content.slice(Math.max(0, templateMatch.index - 120), templateMatch.index + 120);
    if (near.includes("t(") || near.includes("adminT(") || near.includes("data-i18n")) continue;
    hardcodedFindings.push({
      file: relativeFile,
      line: lineNumberAt(content, templateMatch.index),
      text,
      suggestedKey: keySuggestion(text),
      expectedLanguage: "active resolved language or en fallback",
      type: "admin-visible-text-without-t"
    });
  }
}

const report = {
  generatedAt: new Date().toISOString(),
  rules: {
    countryAndLanguageSeparated: true,
    currencyResolvedPerCountry: true,
    fallbackLanguage: "en",
    countryLabelAreaUnchanged: true
  },
  summary: {
    countriesChecked: localeChecks.length,
    invalidLocaleCount: localeChecks.filter(item => item.status !== "ok").length,
    hardcodedFindingCount: hardcodedFindings.length,
    directDictionaryAccessCount: directDictionaryAccess.length,
    incompleteLanguageCount: translationCompleteness.filter(item => item.missingKeys.length).length,
    incompleteMenuLanguageCount: menuCoverage.filter(item => item.missing.length).length
  },
  localeChecks,
  translationCompleteness,
  menuCoverage,
  hardcodedFindings,
  directDictionaryAccess
};

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(jsonReportPath, `${JSON.stringify(report, null, 2)}\n`);

const markdown = [
  "# I18n Audit Report",
  "",
  `Generated at: ${report.generatedAt}`,
  "",
  "## Summary",
  "",
  `- Countries checked: ${report.summary.countriesChecked}`,
  `- Invalid locale mappings: ${report.summary.invalidLocaleCount}`,
  `- Hardcoded visible text findings: ${report.summary.hardcodedFindingCount}`,
  `- Direct dictionary access findings: ${report.summary.directDictionaryAccessCount}`,
  `- Languages with missing keys: ${report.summary.incompleteLanguageCount}`,
  `- Languages with incomplete menu copy: ${report.summary.incompleteMenuLanguageCount}`,
  "",
  "## Hardcoded Findings",
  "",
  ...(hardcodedFindings.length
    ? hardcodedFindings.map(item => `- ${item.file}:${item.line} | "${item.text}" | suggestion: ${item.suggestedKey}`)
    : ["No operational hardcoded Portuguese/visible text findings."]),
  "",
  "## Missing Translation Keys",
  "",
  ...translationCompleteness.map(item => `- ${item.language} (${item.source}): ${item.missingKeys.length ? item.missingKeys.join(", ") : "complete"}`),
  "",
  "## Menu Translation Coverage",
  "",
  ...menuCoverage.map(item => `- ${item.language} (${item.source}): ${item.missing.length ? item.missing.join(", ") : "complete"}`),
  "",
  "## Locale Mapping",
  "",
  ...localeChecks.map(item => `- ${item.country}: ${item.language} / ${item.currency}`)
];
fs.writeFileSync(markdownReportPath, `${markdown.join("\n")}\n`);

const hasErrors = report.summary.invalidLocaleCount
  || report.summary.directDictionaryAccessCount
  || report.summary.hardcodedFindingCount
  || report.summary.incompleteLanguageCount
  || report.summary.incompleteMenuLanguageCount;

console.log(`Wrote ${path.relative(root, jsonReportPath)}`);
console.log(`Wrote ${path.relative(root, markdownReportPath)}`);
console.log(JSON.stringify(report.summary, null, 2));

if (hasErrors) process.exitCode = 1;
