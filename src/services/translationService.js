export function translateFromDictionary(translations, key, fallback = "", lang = "en") {
  return translations[lang]?.[key] ?? translations.en?.[key] ?? fallback ?? key;
}

