import fs from "node:fs";
import path from "node:path";
import {
  baseCountries,
  countrySpeechLocales,
  localizedCountryOverrides,
  worldCountryFallback
} from "../src/data/countries.js";
import {
  generatedInterfaceTranslations,
  rewardInterfaceTranslations,
  translations,
  translatorInterfaceTranslations
} from "../src/data/translations/index.js";
import { menuItems } from "../src/data/menuItems.js";
import { getAdminCountries } from "../src/admin/services/adminLocaleService.js";
import { adminT } from "../src/admin/services/adminI18nService.js";
import {
  getBackofficePriceDisplay,
  getCustomerPriceDisplay,
  renderBackofficePrice,
  renderCustomerPrice
} from "../src/shared/services/currencyDisplayService.js";

const root = process.cwd();
const outputDir = path.join(root, "reports");
const reportPath = path.join(outputDir, "global-country-audit-report.json");
const markdownPath = path.join(outputDir, "global-country-audit-report.md");

const approvedLanguages = new Set(["pt", "en", "es", "it", "fr", "de", "ru", "nl", "zh", "ja", "ko", "ar", "pl", "sv", "tr"]);
const mojibakePattern = /(?:Ã|Â|�|â€|â€™|â€œ|â€|ã‚|ãƒ)/;
const currencyAliases = { CKD: "NZD", CUC: "CUP", KPW: "USD" };
const requiredClientKeys = [
  "table",
  "noTable",
  "currentBill",
  "countryLabel",
  "starters",
  "mains",
  "desserts",
  "ingredients",
  "callWaiter",
  "payBill",
  "finishOrder",
  "sendOrderKitchen",
  "myBill",
  "myOrder",
  "ok",
  "cancel",
  "login",
  "adminLogin"
];
const requiredAdminKeys = [
  "loginTitle",
  "enter",
  "recoverPassword",
  "moduleWaiter",
  "moduleMenu",
  "moduleTables",
  "moduleReports",
  "moduleRewards",
  "moduleCustomers",
  "waiter",
  "table",
  "status",
  "currentBill"
];

const mergedCountries = { ...worldCountryFallback, ...baseCountries };
Object.entries(localizedCountryOverrides).forEach(([code, override]) => {
  if (mergedCountries[code]) mergedCountries[code] = { ...mergedCountries[code], ...override };
});

const dictionaries = buildClientDictionaries();
const exchangeRates = {
  USD: 1,
  BRL: 5.42,
  EUR: 0.92,
  CNY: 7.25,
  JPY: 157.5,
  ARS: 920,
  GBP: 0.78,
  KRW: 1375,
  RUB: 89,
  SEK: 10.6,
  TRY: 32.5,
  PLN: 3.95,
  AOA: 850,
  PYG: 7350,
  CAD: 1.36,
  AUD: 1.51,
  CHF: 0.9
};

const findings = [];
const countries = getAdminCountries();

for (const country of countries) {
  auditCountry(country);
}

auditMenuCopies();
auditHardcodedTextResidue();

const report = {
  generatedAt: new Date().toISOString(),
  summary: {
    countriesChecked: countries.length,
    supportedLanguages: [...approvedLanguages],
    findings: findings.length,
    errors: findings.filter(item => item.level === "error").length,
    warnings: findings.filter(item => item.level === "warn").length
  },
  findings
};

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`);
fs.writeFileSync(markdownPath, renderMarkdown(report));

console.log(`Wrote ${path.relative(root, reportPath)}`);
console.log(`Wrote ${path.relative(root, markdownPath)}`);
console.log(JSON.stringify(report.summary, null, 2));

if (report.summary.errors > 0) process.exitCode = 1;

function auditCountry(country) {
  const code = country.code;
  const resolvedLanguage = resolveLanguage(code);
  const restaurantCurrency = normalizeCurrency(country.currency);
  const customerCurrency = code === "JP" ? "JPY" : code === "AR" ? "ARS" : code === "CN" ? "CNY" : "EUR";

  if (!approvedLanguages.has(resolvedLanguage)) {
    addFinding("error", code, "language", `Idioma resolvido invalido: ${resolvedLanguage}`);
  }

  if (!supportsCurrency(restaurantCurrency)) {
    addFinding("error", code, "currency", `Moeda do restaurante nao suportada pelo Intl: ${restaurantCurrency}`);
  }

  const customerDisplay = getCustomerPriceDisplay(123.45, restaurantCurrency, customerCurrency, {
    exchangeRates,
    sourceCurrency: "USD",
    restaurantLocale: country.locale,
    customerLocale: customerCurrency === "JPY" ? "ja-JP" : customerCurrency === "ARS" ? "es-AR" : customerCurrency === "CNY" ? "zh-CN" : "de-DE"
  });
  const backofficeDisplay = getBackofficePriceDisplay(123.45, restaurantCurrency, {
    exchangeRates,
    sourceCurrency: "USD",
    locale: country.locale
  });
  const customerText = renderCustomerPrice(customerDisplay);
  const backofficeText = renderBackofficePrice(backofficeDisplay);

  if (!customerText.includes(customerDisplay.payable.label) || !customerText.includes("US$")) {
    addFinding("error", code, "customerCurrencyDisplay", `Cliente nao recebeu moeda do restaurante + dolar: ${customerText}`);
  }
  if (restaurantCurrency !== customerCurrency && !customerText.includes(customerDisplay.customer.label)) {
    addFinding("error", code, "customerCurrencyDisplay", `Cliente nao recebeu moeda local dele: ${customerText}`);
  }
  if (!backofficeText.includes(backofficeDisplay.payable.label) || !backofficeText.includes("US$")) {
    addFinding("error", code, "backofficeCurrencyDisplay", `Backoffice nao recebeu moeda restaurante + dolar: ${backofficeText}`);
  }
  assertClean(code, "customerCurrencyDisplay", customerText);
  assertClean(code, "backofficeCurrencyDisplay", backofficeText);

  for (const key of requiredClientKeys) {
    const text = clientT(resolvedLanguage, key);
    if (!text || text === key) addFinding("error", code, "clientTranslation", `Chave cliente sem traducao: ${resolvedLanguage}.${key}`);
    assertClean(code, `client.${key}`, text);
  }

  for (const key of requiredAdminKeys) {
    const text = adminT(resolvedLanguage, key);
    if (!text || text === key) addFinding("error", code, "adminTranslation", `Chave admin sem traducao: ${resolvedLanguage}.${key}`);
    assertClean(code, `admin.${key}`, text);
  }
}

function auditMenuCopies() {
  for (const lang of approvedLanguages) {
    for (const item of menuItems) {
      const text = item.texts?.[lang] || item.texts?.en || item.texts?.pt;
      if (!text?.name) addFinding("error", "MENU", "menuTranslation", `Prato sem nome no idioma ${lang}: ${item.id}`);
      ["name", "description", "pairing", "intolerance"].forEach(field => {
        assertClean("MENU", `${lang}.${item.id}.${field}`, text?.[field] || "");
      });
    }
  }
}

function auditHardcodedTextResidue() {
  const files = [
    ...walk(path.join(root, "src")).filter(file => /\.(vue|js|html)$/.test(file))
  ];
  const residuePattern = /(?:â€¹|â€º|&times;|>×<|>‹<|>›<)/;
  for (const file of files) {
    const text = fs.readFileSync(file, "utf8");
    const match = text.match(residuePattern);
    if (match) {
      addFinding("warn", path.relative(root, file).replaceAll("\\", "/"), "glyphResidue", `Possivel residuo textual: ${match[0]}`);
    }
  }
}

function buildClientDictionaries() {
  const base = translations.pt || {};
  const result = { pt: base };
  for (const lang of approvedLanguages) {
    result[lang] = {
      ...base,
      ...(generatedInterfaceTranslations[lang] || {}),
      ...(rewardInterfaceTranslations[lang] || {}),
      ...(translatorInterfaceTranslations[lang] || {})
    };
  }
  return result;
}

function clientT(lang, key) {
  return String(dictionaries[lang]?.[key] || dictionaries.en?.[key] || dictionaries.pt?.[key] || key);
}

function resolveLanguage(code) {
  const country = mergedCountries[code] || {};
  const speechLang = countrySpeechLocales[code]?.split("-")[0]?.toLowerCase();
  const countryLang = country.lang?.toLowerCase();
  if (speechLang && approvedLanguages.has(speechLang)) return speechLang;
  if (countryLang && approvedLanguages.has(countryLang)) return countryLang;
  return "en";
}

function normalizeCurrency(currency) {
  const code = String(currency || "USD").toUpperCase();
  return currencyAliases[code] || code;
}

function supportsCurrency(currency) {
  try {
    new Intl.NumberFormat("en-US", { style: "currency", currency }).format(1);
    return true;
  } catch {
    return false;
  }
}

function assertClean(country, scope, value) {
  const text = String(value || "");
  if (mojibakePattern.test(text)) addFinding("error", country, scope, `Texto quebrado/mojibake: ${text}`);
}

function addFinding(level, country, scope, message) {
  findings.push({ level, country, scope, message });
}

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(fullPath);
    return [fullPath];
  });
}

function renderMarkdown(currentReport) {
  const lines = [
    "# Global Country Audit Report",
    "",
    `Generated at: ${currentReport.generatedAt}`,
    "",
    "## Summary",
    "",
    `- Countries checked: ${currentReport.summary.countriesChecked}`,
    `- Findings: ${currentReport.summary.findings}`,
    `- Errors: ${currentReport.summary.errors}`,
    `- Warnings: ${currentReport.summary.warnings}`,
    "",
    "## Findings",
    ""
  ];
  if (!currentReport.findings.length) {
    lines.push("No findings.");
  } else {
    currentReport.findings.forEach(item => {
      lines.push(`- [${item.level}] ${item.country} / ${item.scope}: ${item.message}`);
    });
  }
  return `${lines.join("\n")}\n`;
}
