import {
  baseCountries,
  countrySpeechLocales,
  countryNativeNameOverrides,
  countrySearchAliases,
  localizedCountryOverrides,
  worldCountryFallback
} from "../../data/countries.js";

const selectedAdminCountryKey = "esfera_admin_country";
const supportedAdminLanguages = new Set(["pt", "en", "es", "it", "fr", "de", "ru", "nl", "zh", "ja", "ko", "ar", "pl", "sv", "tr"]);
const countryCurrencyAliases = {
  CKD: "NZD",
  CUC: "CUP",
  KPW: "USD"
};

function resolveAdminLanguage(code, country) {
  const speechLanguage = countrySpeechLocales[code]?.split("-")[0]?.toLowerCase();
  if (supportedAdminLanguages.has(speechLanguage)) return speechLanguage;
  const countryLanguage = country.lang?.toLowerCase();
  if (supportedAdminLanguages.has(countryLanguage)) return countryLanguage;
  return "en";
}

export function getAdminCountries() {
  const merged = { ...worldCountryFallback, ...baseCountries };
  Object.entries(localizedCountryOverrides).forEach(([code, override]) => {
    if (merged[code]) merged[code] = { ...merged[code], ...override };
  });

  return Object.entries(merged)
    .map(([code, country]) => ({
      code,
      label: country.label || code,
      englishName: country.englishName || country.localLabel || country.label || code,
      localLabel: country.localLabel || country.label || code,
      nativeName: country.nativeName || countryNativeNameOverrides[code] || country.localLabel || country.label || code,
      localizedNames: country.localizedNames || {
        pt: country.label || code,
        en: country.englishName || country.localLabel || country.label || code
      },
      flag: country.flag || countryFlag(code),
      searchTerms: [
        code,
        country.label,
        country.localLabel,
        country.englishName,
        country.nativeName,
        country.searchLabel,
        ...(country.searchTerms || []),
        ...(countrySearchAliases[code] || []),
        ...Object.values(country.localizedNames || {})
      ].filter(Boolean),
      language: resolveAdminLanguage(code, country),
      currency: countryCurrencyAliases[String(country.currency || "").toUpperCase()] || country.currency || "USD",
      locale: country.locale || "en-US"
    }))
    .sort((a, b) => a.label.localeCompare(b.label, "pt-BR"));
}

export function normalizeAdminSearch(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function countryFlag(code) {
  const normalizedCode = String(code || "").toUpperCase();
  if (normalizedCode.length !== 2) return "\uD83C\uDFF3";
  return normalizedCode
    .split("")
    .map(char => String.fromCodePoint(127397 + char.charCodeAt(0)))
    .join("");
}

export function countryFlagImage(code) {
  const normalizedCode = String(code || "").toLowerCase();
  return /^[a-z]{2}$/.test(normalizedCode)
    ? `https://flagcdn.com/w40/${normalizedCode}.png`
    : "";
}

export function resolveAdminCountry(code) {
  const countries = getAdminCountries();
  return countries.find(country => country.code === String(code || "").toUpperCase()) || null;
}

export function saveSelectedAdminCountry(code) {
  try {
    window?.sessionStorage?.setItem(selectedAdminCountryKey, String(code || "").toUpperCase());
  } catch {}
}

export function readSelectedAdminCountry() {
  try {
    return window?.sessionStorage?.getItem(selectedAdminCountryKey) || "";
  } catch {
    return "";
  }
}

export async function detectAdminCountryByIp() {
  try {
    const response = await fetch("https://ipapi.co/json/");
    if (!response.ok) throw new Error("geo unavailable");
    const data = await response.json();
    const code = String(data.country_code || data.country || "").toUpperCase();
    return resolveAdminCountry(code)?.code || "BR";
  } catch {
    return "BR";
  }
}
