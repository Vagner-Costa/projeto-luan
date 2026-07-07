import { baseCountries, worldCountryFallback, localizedCountryOverrides, countrySpeechLocales, countryNativeNameOverrides, countrySearchAliases } from "./data/countries.js";
import { translations, generatedInterfaceTranslations, rewardInterfaceTranslations, translatorInterfaceTranslations } from "./data/translations/index.js";
import { categoryOrder, fallbackImages, menuItems, englishMenuCopy, frenchMenuCopy, italianMenuCopy, generatedMenuCopies, staticMenuCopies } from "./data/menuItems.js";
import { createCountryCodeSet, isCountrySelectable } from "./services/countryService.js";
import { buildRewardQrUrl, renderRewardQrCanvas } from "./services/qrCodeService.js";
import { getStoredJson, getStoredNumber, setStoredJson, setStoredString } from "./services/storageService.js";
import { translateFromDictionary } from "./services/translationService.js";

export function initClientApp() {
  if (window.__clienteAppStarted) return;
  window.__clienteAppStarted = true;
  let countries = { ...baseCountries };


    const independentCountryCodes = createCountryCodeSet("AD,AE,AF,AG,AL,AM,AO,AR,AT,AU,AZ,BA,BB,BD,BE,BF,BG,BH,BI,BJ,BN,BO,BR,BS,BT,BW,BY,BZ,CA,CD,CF,CG,CH,CI,CL,CM,CN,CO,CR,CU,CV,CY,CZ,DE,DJ,DK,DM,DO,DZ,EC,EE,EG,ER,ES,ET,FI,FJ,FM,FR,GA,GB,GD,GE,GH,GM,GN,GQ,GR,GT,GW,GY,HN,HR,HT,HU,ID,IE,IL,IN,IQ,IR,IS,IT,JM,JO,JP,KE,KG,KH,KI,KM,KN,KP,KR,KW,KZ,LA,LB,LC,LI,LK,LR,LS,LT,LU,LV,LY,MA,MC,MD,ME,MG,MH,MK,ML,MM,MN,MR,MT,MU,MV,MW,MX,MY,MZ,NA,NE,NG,NI,NL,NO,NP,NR,NZ,OM,PA,PE,PG,PH,PK,PL,PS,PT,PW,PY,QA,RO,RS,RU,RW,SA,SB,SC,SD,SE,SG,SI,SK,SL,SM,SN,SO,SR,SS,ST,SV,SY,SZ,TD,TG,TH,TJ,TL,TM,TN,TO,TR,TT,TV,TW,TZ,UA,UG,US,UY,UZ,VA,VC,VE,VN,VU,WS,XK,YE,ZA,ZM,ZW");

    function isSelectableCountry(code) {
      return isCountrySelectable(independentCountryCodes, code);
    }








    Object.entries(rewardInterfaceTranslations).forEach(([lang, copy]) => {
      generatedInterfaceTranslations[lang] = { ...(generatedInterfaceTranslations[lang] || {}), ...copy };
    });

    Object.entries(translatorInterfaceTranslations).forEach(([lang, copy]) => {
      generatedInterfaceTranslations[lang] = { ...(generatedInterfaceTranslations[lang] || {}), ...copy };
    });
    Object.entries(generatedInterfaceTranslations).forEach(([lang, copy]) => {
      translations[lang] = { ...translations.en, ...copy, __uiReady: true };
    });

    translations.pt.countrySearchPlaceholder = "Pesquisar país...";
    translations.es.countrySearchPlaceholder = "Buscar país...";
    translations.de.countrySearchPlaceholder = "Land suchen...";


    countries = { ...countries, ...worldCountryFallback };

    Object.entries(localizedCountryOverrides).forEach(([code, override]) => {
      if (countries[code]) countries[code] = { ...countries[code], ...override };
    });



    const LOYALTY_VALUE_PER_STAMP_USD = 20;
    const WAITER_SERVICE_RATE = 0.10;



    function safeImage(item, index = 0) {
      return (item.images && item.images[index]) || (item.images && item.images[0]) || fallbackImages[item.category] || fallbackImages.mains;
    }













    const staticMenuLangs = new Set(Object.keys(staticMenuCopies));

    menuItems.forEach(item => {
      Object.entries(staticMenuCopies).forEach(([lang, copies]) => {
        const copy = copies[item.id];
        if (!copy) return;
        item.texts[lang] = copy.text;
        item.ingredients[lang] = copy.ingredients;
      });
    });

    let selectedCountry = "BR";
    let exchangeRates = {};
    let order = [];
    let confirmedOrder = [];
    let summaryMode = "cart";
    let countryFilterQuery = "";
    let forceEnglishLanguage = sessionStorage.getItem("saborarteForceEnglishLanguage") === "1";
    const speechTranslationCache = new Map();
    const languageAssetPromises = new Map();
    const LANGUAGE_CACHE_VERSION = "2026-07-06-i18n-v8";

    const countrySelect = document.getElementById("countrySelect");
    const countrySelectLabel = document.getElementById("countrySelectLabel");
    const countrySearch = document.getElementById("countrySearch");
    const languageResetBtn = document.getElementById("languageResetBtn");
    const countryList = document.getElementById("countryList");
    const categoryBar = document.getElementById("categoryBar");
    const menu = document.getElementById("menu");
    const languageLoadingOverlay = document.getElementById("languageLoadingOverlay");
    const languageLoadingTitle = document.getElementById("languageLoadingTitle");
    const backToTop = document.getElementById("backToTop");
    const finishOrderBtn = document.getElementById("finishOrderBtn");
    const bottomRewardsBtn = document.getElementById("bottomRewardsBtn");
    const bottomTranslatorBtn = document.getElementById("bottomTranslatorBtn");
    const translatorPopover = document.getElementById("translatorPopover");
    const translatorStaffBtn = document.getElementById("translatorStaffBtn");
    const translatorCustomerBtn = document.getElementById("translatorCustomerBtn");
    const translatorStatus = document.getElementById("translatorStatus");
    const orderCount = document.getElementById("orderCount");
    const billChip = document.getElementById("billChip");
    const billChipTotal = document.getElementById("billChipTotal");
    const orderSummaryOverlay = document.getElementById("orderSummaryOverlay");
    const orderSummaryList = document.getElementById("orderSummaryList");
    const orderSummaryTotal = document.getElementById("orderSummaryTotal");
    const confirmOrderBtn = document.getElementById("confirmOrderBtn");
    const clearOrderBtn = document.getElementById("clearOrderBtn");
    const summaryWaiterBtn = document.getElementById("summaryWaiterBtn");
    const summaryPayBtn = document.getElementById("summaryPayBtn");
    const appModalOverlay = document.getElementById("appModalOverlay");
    const appModalTitle = document.getElementById("appModalTitle");
    const appModalText = document.getElementById("appModalText");
    const appModalActions = document.getElementById("appModalActions");
    const youtubeModalOverlay = document.getElementById("youtubeModalOverlay");
    const youtubeModalFrame = document.getElementById("youtubeModalFrame");
    const youtubeModalTitle = document.getElementById("youtubeModalTitle");
    const youtubeModalRecipeName = document.getElementById("youtubeModalRecipeName");
    const rewardOverlay = document.getElementById("rewardOverlay");
    const rewardTitle = document.getElementById("rewardTitle");
    const rewardText = document.getElementById("rewardText");
    const rewardCloseBtn = document.getElementById("rewardCloseBtn");
    const rewardRedeemBtn = document.getElementById("rewardRedeemBtn");
    const rewardXBtn = document.getElementById("rewardXBtn");
    const rewardCodeBox = document.getElementById("rewardCodeBox");
    const youtubeModalClose = document.getElementById("youtubeModalClose");
    const loginBtn = document.getElementById("loginBtn");
    const loginOverlay = document.getElementById("loginOverlay");
    const loginClose = document.getElementById("loginClose");
    const loginTitle = document.getElementById("loginTitle");
    const loginSubtitle = document.getElementById("loginSubtitle");
    const loginContent = document.getElementById("loginContent");
    const siteIntroOverlay = document.getElementById("siteIntroOverlay");
    const siteIntroVideo = document.getElementById("siteIntroVideo");
    const introStartBtn = document.getElementById("introStartBtn");
    const introSkipBtn = document.getElementById("introSkipBtn");
    const introCountrySelect = document.getElementById("introCountrySelect");
    const introCountrySelectLabel = document.getElementById("introCountrySelectLabel");
    const introCountrySearch = document.getElementById("introCountrySearch");
    const introLanguageResetBtn = document.getElementById("introLanguageResetBtn");
    const introCountryList = document.getElementById("introCountryList");
    const introContactBtn = document.getElementById("introContactBtn");



    function hasOpenPopup() {
      return [orderSummaryOverlay, appModalOverlay, rewardOverlay, loginOverlay, youtubeModalOverlay]
        .some(overlay => overlay && overlay.classList.contains("open"));
    }

    function updatePopupState() {
      const popupOpen = hasOpenPopup();
      document.body.classList.toggle("popup-open", popupOpen);
      if (backToTop) {
        backToTop.classList.toggle("show", !popupOpen && window.scrollY > 450);
      }
    }

    [orderSummaryOverlay, appModalOverlay, rewardOverlay, loginOverlay, youtubeModalOverlay]
      .filter(Boolean)
      .forEach(overlay => {
        new MutationObserver(updatePopupState).observe(overlay, { attributes: true, attributeFilter: ["class"] });
      });

    function closeSiteIntro() {
      if (!siteIntroOverlay) return;
      if (siteIntroOverlay.dataset.closing === "1") return;
      siteIntroOverlay.dataset.closing = "1";
      sessionStorage.setItem("saborarteIntroSeen", "1");
      siteIntroVideo?.pause?.();
      siteIntroOverlay.classList.remove("is-playing");
      document.body.classList.remove("intro-active");
      window.dispatchEvent(new CustomEvent("saborarte:intro-closed"));
      siteIntroOverlay.remove();
    }

    function setupSiteIntro() {
      if (!siteIntroOverlay) return;
      const forceIntro = new URLSearchParams(window.location.search).get("intro") === "1";
      const alreadySeen = sessionStorage.getItem("saborarteIntroSeen") === "1";
      if (alreadySeen && !forceIntro) {
        siteIntroOverlay.remove();
        return;
      }
      document.body.classList.add("intro-active");
      introSkipBtn?.addEventListener("click", closeSiteIntro);
      introContactBtn?.addEventListener("click", () => {
        const message = encodeURIComponent("Olá, gostaria de saber mais sobre a solução da Esfera cardápio inteligente!");
        window.open(`https://wa.me/5512974041474?text=${message}`, "_blank", "noopener,noreferrer");
      });
      siteIntroVideo?.addEventListener("ended", closeSiteIntro);
      siteIntroVideo?.addEventListener("error", closeSiteIntro);
      introStartBtn?.addEventListener("click", async () => {
        siteIntroOverlay.classList.add("is-playing");
        try {
          siteIntroVideo.currentTime = 0;
          await siteIntroVideo.play();
        } catch {
          closeSiteIntro();
        }
      });
    }

    const approvedExperienceLangs = new Set(["pt", "en", "es", "it", "fr", "de", "ru", "nl", "zh", "ja", "ko", "ar", "pl", "sv", "tr"]);
    const manualExperienceLangs = new Set(["pt", "en", "es", "de", "fr", "it"]);
    approvedExperienceLangs.forEach(lang => {
      if (!translations[lang]) translations[lang] = { ...translations.en };
    });

    const fallbackResolvedLocale = Object.freeze({
      countryCode: "US",
      language: "en",
      currency: "USD",
      locale: "en-US",
      speechLocale: "en-US"
    });
    const countryLocaleMap = {};

    function resolveSupportedLanguage(code) {
      const country = countries[code] || null;
      const speechLang = countrySpeechLocales[code]?.split("-")[0]?.toLowerCase();
      const countryLang = country?.lang?.toLowerCase();
      if (speechLang && approvedExperienceLangs.has(speechLang)) return speechLang;
      if (countryLang && approvedExperienceLangs.has(countryLang)) return countryLang;
      return "en";
    }

    function getDefaultSpeechLocale(language) {
      return {
        ar: "ar-SA", de: "de-DE", en: "en-US", es: "es-ES", fr: "fr-FR", it: "it-IT", ja: "ja-JP",
        ko: "ko-KR", nl: "nl-NL", pl: "pl-PL", pt: "pt-BR", ru: "ru-RU", sv: "sv-SE",
        tr: "tr-TR", zh: "zh-CN"
      }[language] || "en-US";
    }

    function buildCountryLocaleEntry(code) {
      const normalizedCode = String(code || "").toUpperCase();
      const country = countries[normalizedCode];
      if (!country) return { ...fallbackResolvedLocale };
      const language = resolveSupportedLanguage(normalizedCode);
      const currency = country.currency || fallbackResolvedLocale.currency;
      const locale = country.locale || `${language}-${normalizedCode}`;
      const naturalSpeechLocale = countrySpeechLocales[normalizedCode];
      const speechLocale = naturalSpeechLocale?.toLowerCase().startsWith(`${language}-`)
        ? naturalSpeechLocale
        : getDefaultSpeechLocale(language);
      return {
        countryCode: normalizedCode,
        language,
        currency,
        locale,
        speechLocale
      };
    }

    function rebuildCountryLocaleMap() {
      Object.keys(countryLocaleMap).forEach(code => delete countryLocaleMap[code]);
      Object.keys(countries)
        .filter(isSelectableCountry)
        .forEach(code => {
          countryLocaleMap[code] = buildCountryLocaleEntry(code);
        });
    }

    function resolveLocale(countryCode = selectedCountry) {
      const normalizedCode = String(countryCode || "").toUpperCase();
      return countryLocaleMap[normalizedCode] || buildCountryLocaleEntry(normalizedCode);
    }

    rebuildCountryLocaleMap();

    function getCountryNaturalLang(code = selectedCountry) {
      return resolveLocale(code).language;
    }

    function shouldShowCountryInSelector(code) {
      const naturalLocale = countrySpeechLocales[code];
      const naturalLang = naturalLocale?.split("-")[0]?.toLowerCase();
      return Boolean(naturalLang && approvedExperienceLangs.has(naturalLang));
    }

    function getAppLang() {
      if (forceEnglishLanguage) return "en";
      return resolveLocale(selectedCountry).language;
    }

    function getSpeechLocale() {
      const lang = getAppLang();
      if (lang === "en") return "en-US";
      const resolved = resolveLocale(selectedCountry);
      if (resolved.speechLocale?.toLowerCase().startsWith(`${lang}-`)) return resolved.speechLocale;
      return getDefaultSpeechLocale(lang);
    }

    function hasExactSpeechVoice(locale) {
      if (!hasSpeechSynthesisSupport()) return false;
      const voices = window.speechSynthesis.getVoices?.() || [];
      return voices.some(voice => voice.lang?.toLowerCase() === locale.toLowerCase());
    }

    function getSpeechOutputLocale() {
      const locale = getSpeechLocale();
      if (selectedCountry === "PT" && hasSpeechSynthesisSupport()) {
        const voices = window.speechSynthesis.getVoices?.() || [];
        if (voices.length && !hasExactSpeechVoice(locale)) return "en-US";
      }
      return locale;
    }

    function getSpeechLang() {
      return getSpeechOutputLocale().split("-")[0].toLowerCase();
    }

    function getSpeechSourceLang() {
      const appLang = getAppLang();
      const speechLang = getSpeechLang();
      return translations[speechLang] ? speechLang : appLang;
    }

    function translateKey(key, fallback = "", lang = getAppLang()) {
      return translateFromDictionary(translations, key, fallback, lang);
    }

    function getTranslator(lang = getAppLang()) {
      return new Proxy({}, {
        get(_target, key) {
          if (typeof key !== "string") return undefined;
          return translateKey(key, key, lang);
        }
      });
    }

    function tText(key, fallback = "") {
      return translateKey(key, fallback);
    }

    function getDishText(item, lang = getAppLang()) {
      return item.texts[lang] || item.texts.en || item.texts.pt;
    }

    function getDishIngredients(item, lang = getAppLang()) {
      return item.ingredients[lang] || item.ingredients.en || item.ingredients.pt || {};
    }

    function getLanguageCacheKey(lang) {
      return `saborarteLanguageCache:${LANGUAGE_CACHE_VERSION}:${lang}`;
    }

    function applyCachedLanguageAssets(lang, mode = "all") {
      if (manualExperienceLangs.has(lang)) return true;
      if (mode === "ui" && translations[lang]?.__uiReady) return true;
      if (mode === "menu" && translations[lang]?.__menuReady) return true;
      if (mode === "all" && translations[lang]?.__ready) return true;
      try {
        const cached = JSON.parse(localStorage.getItem(getLanguageCacheKey(lang)) || "null");
        if (!cached || cached.version !== LANGUAGE_CACHE_VERSION || cached.lang !== lang) return false;
        let appliedUi = false;
        let appliedMenu = false;
        if (mode === "ui" || mode === "all") {
          if (cached.translations) {
            translations[lang] = { ...translations.en, ...(cached.translations || {}), __uiReady: true };
            appliedUi = true;
          }
        }
        if (mode === "menu" || mode === "all") {
          const cachedItems = cached.menuItems || {};
          menuItems.forEach(item => {
            const cachedItem = cachedItems[item.id];
            if (!cachedItem) return;
            if (cachedItem.texts) item.texts[lang] = cachedItem.texts;
            if (cachedItem.ingredients) item.ingredients[lang] = cachedItem.ingredients;
          });
          appliedMenu = menuItems.every(item => item.texts[lang] && item.ingredients[lang]);
          if (!translations[lang]) translations[lang] = { ...translations.en };
          if (appliedMenu) translations[lang].__menuReady = true;
        }
        if (!translations[lang]) translations[lang] = { ...translations.en };
        translations[lang].__ready = Boolean(translations[lang].__uiReady && translations[lang].__menuReady);
        if (mode === "ui") return appliedUi;
        if (mode === "menu") return appliedMenu;
        return Boolean(translations[lang].__ready);
      } catch (e) {
        localStorage.removeItem(getLanguageCacheKey(lang));
        return false;
      }
    }

    function saveLanguageAssetsCache(lang) {
      if (manualExperienceLangs.has(lang)) return;
      try {
        const menuCache = {};
        menuItems.forEach(item => {
          menuCache[item.id] = {
            texts: item.texts[lang],
            ingredients: item.ingredients[lang]
          };
        });
        localStorage.setItem(getLanguageCacheKey(lang), JSON.stringify({
          version: LANGUAGE_CACHE_VERSION,
          lang,
          cachedAt: Date.now(),
          translations: translations[lang]?.__uiReady ? translations[lang] : null,
          menuItems: menuCache
        }));
      } catch (e) {}
    }

    async function translateForSpeech(text, sourceLang, targetLang) {
      if (!text || !targetLang || sourceLang === targetLang || !approvedExperienceLangs.has(targetLang)) return text;
      const cacheKey = `${sourceLang}:${targetLang}:${text}`;
      if (speechTranslationCache.has(cacheKey)) return speechTranslationCache.get(cacheKey);

      try {
        const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(sourceLang || "auto")}&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(text)}`;
        const response = await fetch(url);
        if (!response.ok) throw new Error("translation");
        const data = await response.json();
        const translated = Array.isArray(data?.[0])
          ? data[0].map(part => part?.[0] || "").join("")
          : "";
        const result = translated.trim() || text;
        speechTranslationCache.set(cacheKey, result);
        return result;
      } catch (e) {
        speechTranslationCache.set(cacheKey, text);
        return text;
      }
    }

    async function ensureUiLanguageAssets(lang) {
      if (!approvedExperienceLangs.has(lang) || manualExperienceLangs.has(lang)) return;
      if (applyCachedLanguageAssets(lang, "ui")) return;
      if (translations[lang]?.__uiReady) return;
      const promiseKey = `${lang}:ui`;
      if (languageAssetPromises.has(promiseKey)) return languageAssetPromises.get(promiseKey);

      const promise = (async () => {
        const base = translations.en;
        const next = { ...translations[lang] };
        const entries = Object.entries(base).filter(([, value]) => typeof value === "string");
        for (const [key, value] of entries) {
          if (next[key] && next[key] !== value) continue;
          next[key] = await translateForSpeech(value, "en", lang);
        }
        next.__uiReady = true;
        next.__ready = Boolean(next.__menuReady);
        translations[lang] = next;
        saveLanguageAssetsCache(lang);
      })();

      languageAssetPromises.set(promiseKey, promise);
      await promise;
    }

    async function ensureMenuLanguageAssets(lang) {
      if (!approvedExperienceLangs.has(lang) || staticMenuLangs.has(lang)) return;
      if (applyCachedLanguageAssets(lang, "menu")) return;
      if (translations[lang]?.__menuReady) return;
      const promiseKey = `${lang}:menu`;
      if (languageAssetPromises.has(promiseKey)) return languageAssetPromises.get(promiseKey);

      const promise = (async () => {
        await Promise.all(menuItems.map(async item => {
          if (!item.texts[lang]) {
            const source = item.texts.en || item.texts.pt;
            const [name, description, pairing, intolerance] = await Promise.all([
              translateForSpeech(source.name, "en", lang),
              translateForSpeech(source.description, "en", lang),
              translateForSpeech(source.pairing, "en", lang),
              translateForSpeech(source.intolerance, "en", lang)
            ]);
            item.texts[lang] = { name, description, pairing, intolerance };
          }
          if (!item.ingredients[lang]) {
            const sourceIngredients = item.ingredients.en || item.ingredients.pt || {};
            const translatedPairs = await Promise.all(Object.entries(sourceIngredients).map(async ([name, description]) => {
              const [translatedName, translatedDescription] = await Promise.all([
                translateForSpeech(name, "en", lang),
                translateForSpeech(description, "en", lang)
              ]);
              return [translatedName, translatedDescription];
            }));
            item.ingredients[lang] = Object.fromEntries(translatedPairs);
          }
        }));
        if (!translations[lang]) translations[lang] = { ...translations.en };
        translations[lang].__menuReady = true;
        translations[lang].__ready = Boolean(translations[lang].__uiReady);
        saveLanguageAssetsCache(lang);
      })();

      languageAssetPromises.set(promiseKey, promise);
      await promise;
    }

    function isLanguageReady(lang) {
      return manualExperienceLangs.has(lang) || translations[lang]?.__uiReady || applyCachedLanguageAssets(lang, "ui");
    }

    function isMenuLanguageReady(lang) {
      return staticMenuLangs.has(lang) || translations[lang]?.__menuReady || applyCachedLanguageAssets(lang, "menu");
    }

    function showLanguageLoading(lang) {
      if (!languageLoadingOverlay) return;
      document.documentElement.dataset.appLang = lang;
      if (languageLoadingTitle) {
        languageLoadingTitle.textContent = translations[lang]?.loadingLanguage || translations.en?.loadingLanguage || "Preparing language";
      }
      languageLoadingOverlay.classList.add("open");
    }

    function hideLanguageLoading() {
      languageLoadingOverlay?.classList.remove("open");
    }

    function normalizeSearch(text) {
      return String(text || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

    function countryFlag(code) {
      const normalizedCode = String(code || "").toUpperCase();
      if (!/^[A-Z]{2}$/.test(normalizedCode)) return "•";
      return [...normalizedCode]
        .map(letter => String.fromCodePoint(127397 + letter.charCodeAt(0)))
        .join("");
    }





    const displayNameCache = {};

    function getCountryDisplayName(code, lang = getAppLang()) {
      const normalizedCode = String(code || "").toUpperCase();
      const normalizedLang = String(lang || "en").toLowerCase();
      const cacheKey = `${normalizedLang}:${normalizedCode}`;
      if (displayNameCache[cacheKey]) return displayNameCache[cacheKey];
      try {
        const displayNames = new Intl.DisplayNames([normalizedLang], { type: "region" });
        const name = displayNames.of(normalizedCode);
        if (name && name !== normalizedCode) {
          displayNameCache[cacheKey] = name;
          return name;
        }
      } catch (e) {}
      return "";
    }

    function getCountryLocalizedNames(code, country = countries[code]) {
      const normalizedCode = String(code || "").toUpperCase();
      const names = { ...(country?.localizedNames || {}) };
      approvedExperienceLangs.forEach(lang => {
        if (!names[lang]) names[lang] = getCountryDisplayName(normalizedCode, lang);
      });
      if (!names.pt) names.pt = country?.label || getCountryDisplayName(normalizedCode, "pt");
      if (!names.en) names.en = country?.englishName || country?.localLabel || getCountryDisplayName(normalizedCode, "en");
      return names;
    }

    function enrichCountry(code, country) {
      const normalizedCode = String(code || "").toUpperCase();
      const englishName = country.englishName || country.localLabel || getCountryDisplayName(normalizedCode, "en") || country.label || normalizedCode;
      const localizedNames = getCountryLocalizedNames(normalizedCode, { ...country, englishName });
      const nativeName = country.nativeName || countryNativeNameOverrides[normalizedCode] || country.localLabel || englishName;
      const searchTerms = [
        normalizedCode,
        country.currency,
        nativeName,
        englishName,
        country.label,
        country.localLabel,
        country.searchLabel,
        ...Object.values(localizedNames),
        ...(country.searchTerms || []),
        ...(countrySearchAliases[normalizedCode] || [])
      ].filter(Boolean);

      return {
        ...country,
        code: normalizedCode,
        flag: country.flag || countryFlag(normalizedCode),
        nativeName,
        englishName,
        localizedNames,
        searchTerms,
        language: country.lang || country.language || "en",
        searchLabel: searchTerms.join(" ")
      };
    }

    function enrichCountries() {
      Object.entries(countries).forEach(([code, country]) => {
        countries[code] = enrichCountry(code, country);
      });
    }

    function getCountrySecondaryLabel(code, country, lang = getAppLang()) {
      const localized = country.localizedNames?.[lang] || country.localizedNames?.en || country.label || country.englishName;
      return normalizeSearch(localized) === normalizeSearch(country.englishName)
        ? country.englishName
        : `${localized} · ${country.englishName}`;
    }

    enrichCountries();
    rebuildCountryLocaleMap();

    function mapCountryLanguage(country) {
      const codes = Object.keys(country.languages || {});
      if (codes.includes("por")) return "pt";
      if (codes.includes("spa")) return "es";
      if (codes.includes("deu")) return "de";
      return "en";
    }

    async function loadWorldCountries() {
      try {
        const response = await fetch("https://restcountries.com/v3.1/all?fields=cca2,flag,name,currencies,languages,translations");
        if (!response.ok) throw new Error("countries");
        const data = await response.json();
        const nextCountries = {};
        data
          .filter(country => country.cca2 && country.name?.common && isSelectableCountry(country.cca2))
          .sort((a, b) => a.name.common.localeCompare(b.name.common))
          .forEach(country => {
            const code = country.cca2.toUpperCase();
            const currency = Object.keys(country.currencies || {})[0] || "USD";
            const lang = mapCountryLanguage(country);
            const nativeName = Object.values(country.name?.nativeName || {})[0]?.common || country.name.common;
            const localizedNames = {
              pt: country.translations?.por?.common,
              en: country.name.common,
              es: country.translations?.spa?.common,
              fr: country.translations?.fra?.common,
              de: country.translations?.deu?.common,
              it: country.translations?.ita?.common,
              ru: country.translations?.rus?.common,
              zh: country.translations?.zho?.common,
              ja: country.translations?.jpn?.common,
              ko: country.translations?.kor?.common,
              ar: country.translations?.ara?.common,
              pl: country.translations?.pol?.common,
              sv: country.translations?.swe?.common,
              tr: country.translations?.tur?.common
            };
            nextCountries[code] = {
              label: country.translations?.por?.common || country.name.common,
              flag: country.flag,
              nativeName,
              englishName: country.name.common,
              localLabel: country.name.common,
              localizedNames,
              lang,
              currency,
              locale: `${lang}-${code}`,
              searchTerms: [nativeName, country.name.common, ...Object.values(localizedNames), currency].filter(Boolean)
            };
          });
        countries = { ...countries, ...nextCountries };
        enrichCountries();
        rebuildCountryLocaleMap();
        if (!countries[selectedCountry] || !isSelectableCountry(selectedCountry)) selectedCountry = "BR";
      } catch (e) {}
    }

    async function loadRates() {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 1800);
        const response = await fetch("https://open.er-api.com/v6/latest/USD", { signal: controller.signal });
        clearTimeout(timeout);
        const data = await response.json();
        exchangeRates = data.rates || {};
      } catch {
        exchangeRates = { BRL: 5, PYG: 7300, ARS: 900, EUR: 0.92 };
      }
    }

    async function detectCountryFromConnection() {
      const sessionCountry = sessionStorage.getItem("saborarteSelectedCountry");
      if (sessionCountry && countries[sessionCountry] && isSelectableCountry(sessionCountry)) {
        selectedCountry = sessionCountry;
        return;
      }

      const endpoints = [
        "https://ipapi.co/json/",
        "https://ipwho.is/"
      ];

      for (const endpoint of endpoints) {
        try {
          const controller = new AbortController();
          const timeout = setTimeout(() => controller.abort(), 1800);
          const response = await fetch(endpoint, { signal: controller.signal });
          clearTimeout(timeout);
          if (!response.ok) continue;
          const data = await response.json();
          const code = String(data.country_code || data.countryCode || "").toUpperCase();
          if (countries[code] && isSelectableCountry(code)) {
            selectedCountry = code;
            forceEnglishLanguage = false;
            sessionStorage.setItem("saborarteSelectedCountry", code);
            sessionStorage.setItem("saborarteForceEnglishLanguage", "0");
            return;
          }
        } catch (e) {}
      }
    }

    function formatPrice(priceUSD) {
      const resolvedLocale = resolveLocale(selectedCountry);
      const rate = exchangeRates[resolvedLocale.currency] || 1;
      const converted = priceUSD * rate;
      let convertedPrice;

      if (resolvedLocale.currency === "PYG") {
        convertedPrice = `₲ ${Math.round(converted).toLocaleString("es-PY")}`;
      } else if (resolvedLocale.currency === "ARS") {
        convertedPrice = `AR$ ${Math.round(converted).toLocaleString("es-AR")}`;
      } else {
        try {
          convertedPrice = new Intl.NumberFormat(resolvedLocale.locale, {
            style: "currency",
            currency: resolvedLocale.currency
          }).format(converted);
        } catch (e) {
          convertedPrice = `${resolvedLocale.currency} ${converted.toFixed(2)}`;
        }
      }

      return `US$ ${priceUSD.toFixed(2)} · ${convertedPrice}`;
    }

    function formatPriceWithCurrencyCode(priceUSD) {
      const resolvedLocale = resolveLocale(selectedCountry);
      return `${formatPrice(priceUSD)} (${resolvedLocale.currency})`;
    }

    function renderCountryWidget({ select, label, search, reset, list }) {
      if (!select || !label || !search || !list) return;
      const lang = getAppLang();
      const t = getTranslator(lang);
      if (label) {
        const countryLabel = (t.countryLabel || "Country").trim();
        label.textContent = normalizeSearch(countryLabel) === "country" ? "Country" : `Country/${countryLabel}`;
      }
      const selectedCountryData = countries[selectedCountry] || countries.BR;
      search.innerHTML = "";
      const selectedPrimary = document.createElement("span");
      selectedPrimary.className = "country-selected-primary";
      selectedPrimary.textContent = `${selectedCountryData.flag || countryFlag(selectedCountry)} ${selectedCountryData.nativeName || selectedCountryData.label}`;
      const selectedSecondary = document.createElement("small");
      selectedSecondary.className = "country-selected-secondary";
      selectedSecondary.textContent = getCountrySecondaryLabel(selectedCountry, selectedCountryData, lang);
      search.append(selectedPrimary, selectedSecondary);
      if (reset) {
        reset.classList.toggle("active", forceEnglishLanguage);
        reset.setAttribute("aria-pressed", forceEnglishLanguage ? "true" : "false");
        reset.title = "English";
      }
      list.innerHTML = "";

      const filter = document.createElement("input");
      filter.className = "country-filter-input";
      filter.type = "search";
      filter.placeholder = t.countrySearchPlaceholder || "Search country...";
      filter.value = countryFilterQuery;
      filter.autocomplete = "off";
      filter.oninput = () => {
        countryFilterQuery = filter.value;
        renderCountries();
        select.classList.add("open");
        const nextFilter = list.querySelector(".country-filter-input");
        if (nextFilter) {
          nextFilter.focus();
          nextFilter.setSelectionRange(nextFilter.value.length, nextFilter.value.length);
        }
      };
      list.appendChild(filter);

      const options = document.createElement("div");
      options.className = "country-options";
      list.appendChild(options);

      const query = normalizeSearch(countryFilterQuery);

      Object.entries(countries)
        .filter(([code]) => isSelectableCountry(code))
        .filter(([code, country]) => !query || normalizeSearch([
          code,
          country.nativeName,
          country.englishName,
          country.label,
          country.searchLabel,
          ...(country.searchTerms || []),
          ...Object.values(country.localizedNames || {})
        ].filter(Boolean).join(" ")).includes(query))
        .sort((a, b) => {
          const aName = a[1].localizedNames?.[lang] || a[1].label || a[1].englishName;
          const bName = b[1].localizedNames?.[lang] || b[1].label || b[1].englishName;
          return aName.localeCompare(bName, lang);
        })
        .forEach(([code, country]) => {
        const button = document.createElement("button");
        button.type = "button";
        const labelWrap = document.createElement("span");
        labelWrap.className = "country-option-label";
        const primary = document.createElement("strong");
        primary.textContent = `${country.flag || countryFlag(code)} ${country.nativeName || country.label}`;
        const secondary = document.createElement("span");
        secondary.textContent = getCountrySecondaryLabel(code, country, lang);
        labelWrap.append(primary, secondary);
        const currency = document.createElement("small");
        currency.textContent = country.currency;
        button.append(labelWrap, currency);
        button.className = code === selectedCountry ? "active" : "";

        button.onclick = async () => {
          selectedCountry = code;
          forceEnglishLanguage = false;
          sessionStorage.setItem("saborarteForceEnglishLanguage", "0");
          sessionStorage.setItem("saborarteSelectedCountry", code);
          countryFilterQuery = "";
          countrySelect?.classList.remove("open");
          introCountrySelect?.classList.remove("open");
          await renderWhenLanguageReady();
        };

        options.appendChild(button);
      });
    }

    function renderCountries() {
      const lang = getAppLang();
      if (!countries[selectedCountry] || !isSelectableCountry(selectedCountry)) {
        selectedCountry = "BR";
      }
      document.documentElement.dataset.appLang = lang;
      document.documentElement.lang = getSpeechLocale();
      renderCountryWidget({
        select: countrySelect,
        label: countrySelectLabel,
        search: countrySearch,
        reset: languageResetBtn,
        list: countryList
      });
      renderCountryWidget({
        select: introCountrySelect,
        label: introCountrySelectLabel,
        search: introCountrySearch,
        reset: introLanguageResetBtn,
        list: introCountryList
      });
    }


    function categoryIcon(category) {
      return {
        starters: `
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="7" />
            <circle cx="12" cy="12" r="3" />
            <path d="M4 20h16" />
          </svg>
        `,
        mains: `
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 3v18" />
            <path d="M4 3v5a3 3 0 0 0 6 0V3" />
            <path d="M16 3v18" />
            <path d="M16 3c3 2 4 5 4 9h-4" />
          </svg>
        `,
        desserts: `
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 11h14l-2 9H7l-2-9Z" />
            <path d="M7 11a5 5 0 0 1 10 0" />
            <path d="M12 3v3" />
            <path d="M9 5h6" />
          </svg>
        `,
        drinks: `
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 3h12l-1.5 8a4.5 4.5 0 0 1-9 0L6 3Z" />
            <path d="M12 15v6" />
            <path d="M9 21h6" />
            <path d="M8 7h8" />
          </svg>
        `
      }[category] || `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
        </svg>
      `;
    }

    function renderCategoryBar() {
      const lang = getAppLang();
      categoryBar.innerHTML = "";

      categoryOrder.forEach(category => {
        const button = document.createElement("button");
        button.type = "button";
        button.innerHTML = `<span class="cat-icon">${categoryIcon(category)}</span><span>${translateKey(category, category, lang)}</span>`;

        button.onclick = () => {
          const section = document.getElementById(`section-${category}`);
          if (section) {
            section.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        };

        categoryBar.appendChild(button);
      });
    }

    function translateStaticTexts() {
      const lang = getAppLang();

      document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        element.textContent = translateKey(key, element.textContent, lang);
      });

      backToTop.setAttribute("aria-label", translateKey("backToTop", "Back to top", lang));
      rewardXBtn?.setAttribute("aria-label", translateKey("rewardClose", "Close", lang));
      youtubeModalClose?.setAttribute("aria-label", translateKey("closeVideo", translateKey("rewardClose", "Close", lang), lang));
    }

    function renderMenu() {
      const lang = getAppLang();
      const grouped = {};

      menuItems.forEach(item => {
        if (!grouped[item.category]) grouped[item.category] = [];
        grouped[item.category].push(item);
      });

      menu.innerHTML = "";

      categoryOrder.forEach(category => {
        const items = grouped[category] || [];
        if (!items.length) return;

        const title = document.createElement("h2");
        title.className = "section-title";
        title.id = `section-${category}`;
        title.textContent = translateKey(category, category, lang);
        menu.appendChild(title);

        const wrap = document.createElement("div");
        wrap.className = "category-products-wrap";

        const row = document.createElement("div");
        row.className = "category-row";
        row.id = `row-${category}`;
        row.setAttribute("aria-label", title.textContent);
        wrap.appendChild(row);

        if (items.length > 1) {
          wrap.insertAdjacentHTML("beforeend", `
            <button class="category-product-nav prev" type="button" onclick="moveCategoryRow('row-${category}', -1)" aria-label="${tText("previous", "Anterior")}"><span>‹</span></button>
            <button class="category-product-nav next" type="button" onclick="moveCategoryRow('row-${category}', 1)" aria-label="${tText("next", "Próximo")}"><span>›</span></button>
          `);
        }

        menu.appendChild(wrap);

        items.forEach(item => {
          const text = getDishText(item, lang);
          const ingredients = getDishIngredients(item, lang);

          const card = document.createElement("article");
          card.className = prefersReducedMotion() ? "card" : "card premium-card-enter";
          card.style.setProperty("--enter-delay", `${Math.min(items.indexOf(item) * 55, 220)}ms`);
          card.dataset.itemId = item.id;

          const carouselImages = item.images || [item.image || safeImage(item)];
          const fallbackImage = safeImage(item);
          const carouselMedia = [
            ...carouselImages.map(image => ({ type: "image", src: image })),
            ...(item.video ? [{
              type: item.video.type || "video",
              src: item.video.src || "",
              youtubeId: item.video.youtubeId || "",
              youtubeUrl: item.video.youtubeUrl || "",
              poster: item.video.poster || fallbackImage
            }] : [])
          ];
          const carouselId = `carousel-${item.id}`;

          card.innerHTML = `
            <div class="card-carousel" id="${carouselId}" data-index="0">
              <div class="carousel-track">
                ${carouselMedia.map((media, index) => {
                  if (media.type === "youtube") {
                    const youtubeUrl = media.youtubeUrl || `https://www.youtube.com/watch?v=${media.youtubeId}`;
                    const thumb = media.poster || (media.youtubeId ? `https://img.youtube.com/vi/${media.youtubeId}/hqdefault.jpg` : fallbackImage);
                    return `
                      <div class="carousel-slide video-slide youtube-fallback" role="button" tabindex="0" onclick="openYoutubeModal('${media.youtubeId || ''}', '${encodeURIComponent(youtubeUrl)}', '${encodeURIComponent(text.name)}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault(); openYoutubeModal('${media.youtubeId || ''}', '${encodeURIComponent(youtubeUrl)}', '${encodeURIComponent(text.name)}')}">
                        <img class="video-poster-img" src="${thumb}" alt="${text.name}" onerror="this.onerror=null; this.src='${fallbackImage}';">
                        <span class="video-pill">${translateKey("videoLabel", "Video", lang)}</span>
                        <button class="youtube-open-btn" type="button" onclick="event.stopPropagation(); openYoutubeModal('${media.youtubeId || ''}', '${encodeURIComponent(youtubeUrl)}', '${encodeURIComponent(text.name)}')">
                          ▶ ${translateKey("watchOnYoutube", translateKey("watchVideo", "Open video", lang), lang)}
                        </button>
                      </div>
                    `;
                  }

                  if (media.type === "video") {
                    return `
                      <div class="carousel-slide video-slide">
                        <span class="video-pill">${translateKey("videoLabel", "Video", lang)}</span>
                        <video controls preload="metadata" playsinline poster="${media.poster}"
                               onplay="this.closest('.carousel-slide').classList.add('playing')"
                               onpause="this.closest('.carousel-slide').classList.remove('playing')"
                               onerror="this.style.display='none'; this.parentElement.classList.add('video-missing'); this.parentElement.style.backgroundImage='linear-gradient(rgba(0,0,0,.20), rgba(0,0,0,.62)), url(${media.poster})'; this.parentElement.style.backgroundSize='cover'; this.parentElement.style.backgroundPosition='center';">
                          <source src="${media.src}" type="video/mp4">
                        </video>
                        <div class="video-local-hint">MP4</div>
                      </div>
                    `;
                  }

                  return `
                    <div class="carousel-slide">
                      <img src="${media.src}" alt="${text.name}" onerror="this.onerror=null; this.src='${fallbackImage}';">
                    </div>
                  `;
                }).join("")}
              </div>
              ${carouselMedia.length > 1 ? `
                <button class="carousel-btn prev" type="button" onclick="moveCarousel('${carouselId}', -1)">‹</button>
                <button class="carousel-btn next" type="button" onclick="moveCarousel('${carouselId}', 1)">›</button>
                <div class="carousel-dots">
                  ${carouselMedia.map((media, index) => `<span class="carousel-dot ${index === 0 ? "active" : ""} ${media.type === "video" ? "video-dot" : ""}"></span>`).join("")}
                </div>
              ` : ""}
            </div>
            <div class="card-content">
              <div class="dish-head">
                <h3>${text.name}</h3>
                <div class="dish-actions-inline">
                  <button class="speak-dish-btn" id="speak-${item.id}" type="button" onclick="toggleDishAudio('${item.id}')" aria-label="${translateKey("listenDish", "Listen to description", lang)}" title="${translateKey("listenDish", "Listen to description", lang)}"><span class="sound-icon">▶</span><span class="sound-label">${translateKey("listenShort", "Listen", lang)}</span></button>
                </div>
              </div>
              <p>${text.description}</p>
              <div class="price">${formatPrice(item.priceUSD)}</div>

              <div class="info-action-row">
                <button class="info-action-btn" type="button" onclick="openDishInfo('${item.id}', 'ingredients')"><span class="info-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16" /><path d="M6 12a6 6 0 0 1 12 0" /><path d="M7 16h10" /><path d="M9 20h6" /></svg></span>${translateKey("ingredients", "Ingredients", lang)}</button>
                <button class="info-action-btn" type="button" onclick="openDishInfo('${item.id}', 'pairing')"><span class="info-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h5l-.7 7a3 3 0 0 1-6 0L4.6 3H7Z" /><path d="M17 3h3l-.5 6a2.5 2.5 0 0 1-5 0L14 3h3Z" /><path d="M8.3 13v6" /><path d="M6 19h5" /><path d="M17 12v7" /><path d="M15 19h4" /></svg></span>${translateKey("pairing", "Pairing", lang)}</button>
                <button class="info-action-btn" type="button" onclick="openDishInfo('${item.id}', 'intolerance')"><span class="info-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 3.8 19a1.3 1.3 0 0 0 1.2 2h14a1.3 1.3 0 0 0 1.2-2L12 3Z" /><path d="M12 8v6" /><path d="M12 17.5h.01" /></svg></span>${translateKey("intolerance", "Allergy notice", lang)}</button>
              </div>

              <div class="order-box">
                <label class="order-label" for="note-${item.id}">${translateKey("orderNote", "Order note", lang)}</label>
                <textarea class="order-note" id="note-${item.id}" placeholder="${translateKey("orderPlaceholder", "Ex: no onion, sauce on the side...", lang)}"></textarea>

                <div class="order-row">
                  <div class="qty-control">
                    <button class="qty-btn" type="button" onclick="changeQty('${item.id}', -1)">−</button>
                    <span class="qty-value" id="qty-${item.id}">1</span>
                    <button class="qty-btn" type="button" onclick="changeQty('${item.id}', 1)">+</button>
                  </div>
                  <button class="add-order-btn" type="button" onclick="addToOrder('${item.id}', this)">
                    ${translateKey("addOrder", "Add order", lang)}
                  </button>
                </div>
              </div>
            </div>
          `;

          row.appendChild(card);
        });
      });
    }


    function getYoutubeEmbedUrl(youtubeId, encodedUrl) {
      if (youtubeId) return `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&playsinline=1&rel=0&modestbranding=1`;
      const url = decodeURIComponent(encodedUrl || "");
      const match = url.match(/[?&]v=([^&]+)/) || url.match(/youtu\.be\/([^?&]+)/);
      return match ? `https://www.youtube-nocookie.com/embed/${match[1]}?autoplay=1&playsinline=1&rel=0&modestbranding=1` : url;
    }

    function openYoutubeModal(youtubeId, encodedUrl, encodedTitle) {
      const title = decodeURIComponent(encodedTitle || "Vídeo");
      youtubeModalTitle.textContent = tText("videoLabel", "Vídeo");
      if (youtubeModalRecipeName) youtubeModalRecipeName.textContent = title;
      youtubeModalFrame.src = getYoutubeEmbedUrl(youtubeId, encodedUrl);
      youtubeModalOverlay.classList.add("open");
    }

    function closeYoutubeModal() {
      youtubeModalOverlay.classList.remove("open");
      youtubeModalFrame.src = "";
    }

    function moveCategoryRow(rowId, direction) {
      const row = document.getElementById(rowId);
      if (!row) return;
      const card = row.querySelector(".card");
      const gap = 14;
      const amount = card ? card.getBoundingClientRect().width + gap : row.clientWidth * .92;
      row.scrollBy({ left: direction * amount, behavior: "smooth" });
      setTimeout(() => {
        const cards = Array.from(row.querySelectorAll('.card[data-item-id]'));
        if (!cards.length) return;
        const rowRect = row.getBoundingClientRect();
        const targetX = rowRect.left + rowRect.width / 2;
        let best = cards[0];
        let bestDistance = Infinity;
        cards.forEach(cardEl => {
          const rect = cardEl.getBoundingClientRect();
          const distance = Math.abs((rect.left + rect.width / 2) - targetX);
          if (distance < bestDistance) { bestDistance = distance; best = cardEl; }
        });
        if (best?.dataset?.itemId) voiceCursorItemId = best.dataset.itemId;
      }, 380);
    }

    function moveCarousel(carouselId, direction) {
      const carousel = document.getElementById(carouselId);
      if (!carousel) return;

      const track = carousel.querySelector(".carousel-track");
      const slides = carousel.querySelectorAll(".carousel-slide");
      const dots = carousel.querySelectorAll(".carousel-dot");
      if (!track || !slides.length) return;

      carousel.querySelectorAll("video").forEach(video => video.pause());

      const current = Number(carousel.dataset.index) || 0;
      const next = (current + direction + slides.length) % slides.length;

      carousel.dataset.index = next;
      track.style.transform = `translateX(-${next * 100}%)`;

      dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === next);
      });
      pulseElement(slides[next], "premium-slide-focus", 520);
    }

    let carouselAutoplayTimers = [];

    function clearCarouselAutoplay() {
      carouselAutoplayTimers.forEach(timer => clearTimeout(timer));
      carouselAutoplayTimers = [];
    }

    function setupCarouselAutoplay() {
      clearCarouselAutoplay();
      document.querySelectorAll(".card-carousel").forEach(carousel => {
        const slides = carousel.querySelectorAll(".carousel-slide");
        if (slides.length <= 1) return;

        carousel.dataset.autoplay = "true";
        carousel.dataset.autoplayTick = "0";

        const scheduleNext = () => {
          const timer = setTimeout(() => {
            if (!document.body.contains(carousel)) return;
            const activeVideo = carousel.querySelector("video");
            if (!activeVideo || activeVideo.paused || activeVideo.ended) {
              moveCarousel(carousel.id, 1);
              carousel.dataset.autoplayTick = String((Number(carousel.dataset.autoplayTick) || 0) + 1);
            }
            scheduleNext();
          }, 5000);
          carouselAutoplayTimers.push(timer);
        };

        scheduleNext();
      });
    }

    function pauseCarouselAutoplayWhileInteracting(carouselId) {
      const carousel = document.getElementById(carouselId);
      if (!carousel) return;
      carousel.dataset.autoplayTick = carousel.dataset.autoplayTick || "0";
    }


    let audioFollowSwipeTimer = null;
    let audioFollowViewportTimer = null;

    function getCenteredItemIdInRow(row) {
      const cards = Array.from(row.querySelectorAll('.card[data-item-id]'));
      if (!cards.length) return null;
      const rowRect = row.getBoundingClientRect();
      const targetX = rowRect.left + rowRect.width / 2;
      let bestCard = cards[0];
      let bestDistance = Infinity;
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.left + rect.width / 2;
        const distance = Math.abs(cardCenter - targetX);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestCard = card;
        }
      });
      return bestCard?.dataset?.itemId || null;
    }

    function getMostVisibleItemIdInViewport() {
      const cards = Array.from(document.querySelectorAll('.category-row .card[data-item-id]'));
      if (!cards.length) return null;
      let bestCard = null;
      let bestScore = -Infinity;

      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const visibleWidth = Math.max(0, Math.min(rect.right, window.innerWidth) - Math.max(rect.left, 0));
        const visibleHeight = Math.max(0, Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0));
        const visibleArea = visibleWidth * visibleHeight;
        if (visibleArea <= 0) return;

        const centerDistance = Math.abs((rect.top + rect.height / 2) - (window.innerHeight / 2));
        const score = visibleArea - centerDistance * 8;
        if (!bestCard || score > bestScore) {
          bestScore = score;
          bestCard = card;
        }
      });

      return bestCard?.dataset?.itemId || null;
    }

    function switchAudioToVisibleDish(itemId) {
      if (!itemId || itemId === currentSpeechItemId) return;
      voiceCursorItemId = itemId;
      voiceSequenceItemId = itemId;
      speechEndedByCommand = true;
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      resetAudioButtons();
      setTimeout(() => toggleDishAudio(itemId), 160);
    }

    function setupAudioFollowSwipe() {
      document.querySelectorAll('.category-row').forEach(row => {
        if (row.dataset.audioFollowReady === "1") return;
        row.dataset.audioFollowReady = "1";
        row.addEventListener('scroll', () => {
          if (!currentSpeechItemId || !('speechSynthesis' in window) || !window.speechSynthesis.speaking) return;
          clearTimeout(audioFollowSwipeTimer);
          audioFollowSwipeTimer = setTimeout(() => {
            const visibleItemId = getCenteredItemIdInRow(row);
            switchAudioToVisibleDish(visibleItemId);
          }, 220);
        }, { passive: true });
      });
    }

    function setupAudioFollowViewport() {
      window.addEventListener("scroll", () => {
        if (!currentSpeechItemId || !('speechSynthesis' in window) || !window.speechSynthesis.speaking) return;
        clearTimeout(audioFollowViewportTimer);
        audioFollowViewportTimer = setTimeout(() => {
          const visibleItemId = getMostVisibleItemIdInViewport();
          switchAudioToVisibleDish(visibleItemId);
        }, 260);
      }, { passive: true });
    }

    let currentSpeechItemId = null;
    let speechEndedByCommand = false;
    let menuVoiceActive = false;
    let menuNarrationSequenceActive = false;
    let voiceCursorItemId = null;
    let voiceSequenceItemId = null;
    let audioCompatibilityMessageTimer = 0;

    const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent)
      || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

    function hasSpeechSynthesisSupport() {
      return "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
    }

    async function showAudioCompatibilityMessage(type = "audio") {
      const now = Date.now();
      if (now - audioCompatibilityMessageTimer < 1200) return;
      audioCompatibilityMessageTimer = now;

      const lang = getAppLang();
      await ensureUiLanguageAssets(lang);
      const titles = {
        audio: tText("audioUnavailableTitle", "Audio unavailable on this device")
      };
      const texts = {
        audio: tText("audioUnavailableText", "This device or browser does not support audio reading of the menu. You can still view products and place your order normally.")
      };

      showAppModal({
        title: titles[type] || titles.audio,
        text: texts[type] || texts.audio,
        confirmText: translateKey("ok", "OK", lang)
      });
    }

    function getSpeechVoice(locale) {
      if (!hasSpeechSynthesisSupport()) return null;
      const voices = window.speechSynthesis.getVoices?.() || [];
      const normalizedLocale = locale.toLowerCase();
      const isEnglishLocale = normalizedLocale.startsWith("en-");
      const canUseSameLanguageVoice = !isEnglishLocale && !(selectedCountry === "PT" && normalizedLocale === "pt-pt");
      return voices.find(voice => voice.lang?.toLowerCase() === normalizedLocale)
        || voices.find(voice => canUseSameLanguageVoice && voice.lang?.toLowerCase().startsWith(`${normalizedLocale.slice(0, 2)}-`))
        || voices.find(voice => isEnglishLocale && voice.lang?.toLowerCase().startsWith("en-"))
        || voices.find(voice => voice.lang?.toLowerCase() === "en-us")
        || voices.find(voice => voice.lang?.toLowerCase().startsWith("en-"))
        || null;
    }

    function prepareSpeechSynthesis() {
      if (!hasSpeechSynthesisSupport()) return;
      try {
        window.speechSynthesis.getVoices?.();
        window.speechSynthesis.resume?.();
      } catch (e) {}
    }

    function unlockSpeechSynthesisForIOS() {
      if (!isIOSDevice || !hasSpeechSynthesisSupport()) return;
      prepareSpeechSynthesis();
    }

    function speakUtterance(utterance) {
      if (!hasSpeechSynthesisSupport()) {
        showAudioCompatibilityMessage("audio");
        return false;
      }

      const locale = getSpeechOutputLocale();
      utterance.lang = locale;
      const voice = getSpeechVoice(locale);
      if (voice) utterance.voice = voice;

      try {
        window.speechSynthesis.resume?.();
        window.speechSynthesis.speak(utterance);
        setTimeout(() => {
          try {
            if (window.speechSynthesis.speaking) window.speechSynthesis.resume?.();
          } catch (e) {}
        }, 250);
        return true;
      } catch (e) {
        showAudioCompatibilityMessage("audio");
        return false;
      }
    }

    ["pointerdown", "touchstart", "click"].forEach(eventName => {
      window.addEventListener(eventName, unlockSpeechSynthesisForIOS, { once: true, passive: true });
    });
    if (hasSpeechSynthesisSupport()) {
      window.speechSynthesis.onvoiceschanged = prepareSpeechSynthesis;
      prepareSpeechSynthesis();
    }

    function resetAudioButtons() {
      const bottomBtn = document.getElementById('bottomListenBtn');
      if (bottomBtn) {
        bottomBtn.classList.remove('playing');
        bottomBtn.classList.remove('listening');
        const lang = getAppLang();
        const label = bottomBtn.querySelector('[data-i18n="voiceMenu"]');
        if (label) label.textContent = translateKey("voiceMenu", "Listen to menu", lang);
      }
      document.querySelectorAll(".speak-dish-btn").forEach(button => {
        const lang = getAppLang();
        button.classList.remove("speaking");
        const icon = button.querySelector(".sound-icon");
        const label = button.querySelector(".sound-label");
        if (icon) icon.textContent = "▶";
        if (label) label.textContent = translateKey("listenShort", "Listen", lang);
      });
      currentSpeechItemId = null;
    }

    function updateVoiceCommandUi() {
      const lang = getAppLang();
      const bottomBtn = document.getElementById('bottomListenBtn');
      if (bottomBtn) {
        bottomBtn.classList.remove('listening');
        const bottomLabel = bottomBtn.querySelector('[data-i18n="voiceMenu"]');
        if (bottomLabel) bottomLabel.textContent = translateKey("voiceMenu", "Listen to menu", lang);
      }

      const btn = document.getElementById('voiceMenuBtn');
      if (btn) {
        btn.classList.remove('listening');
        const strong = btn.querySelector('strong');
        if (strong) strong.textContent = translateKey("voiceMenu", "Listen to menu", lang);
      }
    }

    function normalizeVoiceText(text) {
      return (text || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
    }

    function getOrderedMenuItems() {
      return categoryOrder.flatMap(category =>
        menuItems.filter(item => item.category === category)
      );
    }

    function getMenuItemById(itemId) {
      return menuItems.find(item => item.id === itemId) || null;
    }

    function getNextMenuItemId(itemId) {
      const orderedItems = getOrderedMenuItems();
      const index = orderedItems.findIndex(item => item.id === itemId);
      if (index < 0) return orderedItems[0]?.id || null;
      return orderedItems[index + 1]?.id || orderedItems[index]?.id || null;
    }

    function getFollowingMenuItemId(itemId) {
      const orderedItems = getOrderedMenuItems();
      const index = orderedItems.findIndex(item => item.id === itemId);
      if (index < 0) return orderedItems[0]?.id || null;
      return orderedItems[index + 1]?.id || null;
    }

    function getFirstMenuItemId() {
      return getOrderedMenuItems()[0]?.id || null;
    }

    function getCurrentVisibleMenuItemId() {
      const cards = Array.from(document.querySelectorAll('.category-row .card[data-item-id]'));
      if (!cards.length) return getFirstMenuItemId();
      const viewportCenter = window.innerHeight / 2;
      let bestCard = cards[0];
      let bestDistance = Infinity;
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const visibleY = rect.bottom > 0 && rect.top < window.innerHeight;
        const distance = Math.abs(cardCenter - viewportCenter) + (visibleY ? 0 : 10000);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestCard = card;
        }
      });
      return bestCard?.dataset?.itemId || getFirstMenuItemId();
    }

    function getVoiceBaseItemId() {
      return currentSpeechItemId || voiceSequenceItemId || voiceCursorItemId || getFirstMenuItemId();
    }

    function runVoiceCommand(heard) {
      const normalized = normalizeVoiceText(heard);
      const wantsListenMenu = normalized.includes('ouvir cardapio') || normalized.includes('escutar cardapio') || normalized.includes('listen to menu') || normalized.includes('ecouter le menu') || normalized.includes('menu anhoren');
      const wantsNext = normalized.includes('proximo prato') || normalized.includes('prox prato') || normalized.includes('seguinte prato') || normalized.includes('next dish') || normalized.includes('plat suivant') || normalized.includes('nachstes gericht');
      const wantsStop = normalized.includes('parar') || normalized.includes('para') || normalized.includes('interromper') || normalized.includes('stop') || normalized.includes('arreter') || normalized.includes('stopp');

      if (!wantsListenMenu && !wantsNext && !wantsStop) return false;

      if (wantsStop) {
        speechEndedByCommand = true;
        menuNarrationSequenceActive = false;
        voiceCursorItemId = currentSpeechItemId || voiceSequenceItemId || voiceCursorItemId;
        if (hasSpeechSynthesisSupport()) window.speechSynthesis.cancel();
        resetAudioButtons();
        updateVoiceCommandUi();
        return true;
      }

      if (wantsListenMenu) {
        speechEndedByCommand = true;
        menuNarrationSequenceActive = true;
        menuVoiceActive = true;
        if (hasSpeechSynthesisSupport()) window.speechSynthesis.cancel();
        const firstId = getFirstMenuItemId();
        resetAudioButtons();
        updateVoiceCommandUi();
        if (firstId) {
          voiceCursorItemId = firstId;
          voiceSequenceItemId = firstId;
          focusDishCard(firstId, null);
          setTimeout(() => toggleDishAudio(firstId), 420);
        }
        return true;
      }

      if (wantsNext) {
        speechEndedByCommand = true;
        menuNarrationSequenceActive = true;
        if (hasSpeechSynthesisSupport()) window.speechSynthesis.cancel();
        const baseId = getVoiceBaseItemId();
        const nextId = baseId ? getNextMenuItemId(baseId) : getFirstMenuItemId();
        resetAudioButtons();
        updateVoiceCommandUi();
        if (nextId) {
          voiceCursorItemId = nextId;
          voiceSequenceItemId = nextId;
          focusDishCard(nextId, baseId);
          setTimeout(() => toggleDishAudio(nextId), 420);
        }
        return true;
      }

      return false;
    }

    function getFirstItemByCategory(category) {
      return menuItems.find(item => item.category === category)?.id || null;
    }

    function getCategoryFromVoice(heard) {
      if (!heard) return null;
      if (heard.includes('entrada') || heard.includes('entradas') || heard.includes('starter') || heard.includes('vorspeise')) return 'starters';
      if (heard.includes('prato principal') || heard.includes('pratos principais') || heard.includes('principal') || heard.includes('main') || heard.includes('hauptgericht')) return 'mains';
      if (heard.includes('sobremesa') || heard.includes('sobremesas') || heard.includes('postre') || heard.includes('dessert') || heard.includes('desserts')) return 'desserts';
      if (heard.includes('bebida') || heard.includes('bebidas') || heard.includes('drink') || heard.includes('drinks') || heard.includes('getrank') || heard.includes('getraenk')) return 'drinks';
      return null;
    }

    async function speakMenuIntro() {
      const lang = getAppLang();
      if (!hasSpeechSynthesisSupport()) {
        showAudioCompatibilityMessage("audio");
        return;
      }
      window.speechSynthesis.cancel();
      const speechLang = getSpeechLang();
      const sourceText = translateKey("menuAudioIntro", "Menu available.", lang);
      const introText = await translateForSpeech(sourceText, lang, speechLang);
      const utterance = new SpeechSynthesisUtterance(introText);
      utterance.rate = 0.9;
      speakUtterance(utterance);
    }

    function focusDishCard(itemId, fromItemId = null) {
      voiceCursorItemId = itemId;
      const item = getMenuItemById(itemId);
      const fromItem = getMenuItemById(fromItemId);
      const button = document.getElementById(`speak-${itemId}`);
      const card = button ? button.closest(".card") : document.querySelector(`.card[data-item-id="${itemId}"]`);
      if (!card) return;
      const row = card.closest('.category-row');
      const sameCategory = item && fromItem && item.category === fromItem.category;
      if (row) {
        row.scrollTo({
          left: Math.max(0, card.offsetLeft - row.offsetLeft - 4),
          behavior: 'smooth'
        });
      }
      if (!sameCategory) {
        const section = item ? document.getElementById(`section-${item.category}`) : null;
        (section || card).scrollIntoView({ behavior: "smooth", block: "start", inline: "nearest" });
        setTimeout(() => {
          if (row) {
            row.scrollTo({
              left: Math.max(0, card.offsetLeft - row.offsetLeft - 4),
              behavior: 'smooth'
            });
          }
        }, 260);
      }
    }

    function continueMenuNarrationFrom(itemId) {
      if (!menuNarrationSequenceActive || speechEndedByCommand) {
        resetAudioButtons();
        return;
      }

      const nextId = getFollowingMenuItemId(itemId);
      if (!nextId) {
        menuNarrationSequenceActive = false;
        menuVoiceActive = false;
        voiceSequenceItemId = itemId;
        voiceCursorItemId = itemId;
        resetAudioButtons();
        updateVoiceCommandUi();
        return;
      }

      voiceCursorItemId = nextId;
      voiceSequenceItemId = nextId;
      resetAudioButtons();
      updateVoiceCommandUi();
      focusDishCard(nextId, itemId);
      setTimeout(() => {
        if (!menuNarrationSequenceActive || speechEndedByCommand) return;
        toggleDishAudio(nextId);
      }, 520);
    }

    function stopMenuVoiceAssistant() {
      menuVoiceActive = false;
      menuNarrationSequenceActive = false;
      updateVoiceCommandUi();
    }

    async function playMenuFromFirstDish() {
      if (!hasSpeechSynthesisSupport()) {
        showAudioCompatibilityMessage("audio");
        return;
      }
      menuNarrationSequenceActive = true;
      menuVoiceActive = true;
      if (hasSpeechSynthesisSupport()) window.speechSynthesis.cancel();
      resetAudioButtons();
      updateVoiceCommandUi();
      const firstId = getFirstMenuItemId();
      if (firstId) {
        voiceCursorItemId = firstId;
        voiceSequenceItemId = firstId;
        focusDishCard(firstId, null);
        setTimeout(() => toggleDishAudio(firstId), 260);
      }
    }

    async function toggleMenuVoiceAssistant() {
      if (menuVoiceActive) {
        stopMenuVoiceAssistant();
        if (hasSpeechSynthesisSupport()) window.speechSynthesis.cancel();
        resetAudioButtons();
        return;
      }
      await playMenuFromFirstDish();
    }

    async function toggleDishAudio(itemId) {
      const lang = getSpeechSourceLang();
      const item = menuItems.find(menuItem => menuItem.id === itemId);
      if (!item) return;
      if (!hasSpeechSynthesisSupport()) {
        showAudioCompatibilityMessage("audio");
        return;
      }

      if (currentSpeechItemId === itemId && window.speechSynthesis.speaking) {
        speechEndedByCommand = true;
        menuNarrationSequenceActive = false;
        window.speechSynthesis.cancel();
        resetAudioButtons();
        return;
      }

      speechEndedByCommand = false;
      menuNarrationSequenceActive = true;
      menuVoiceActive = true;
      window.speechSynthesis.cancel();
      resetAudioButtons();

      const text = getDishText(item, lang);
      const ingredients = getDishIngredients(item, lang);
      const ingredientText = Object.entries(ingredients)
        .map(([name, description]) => `${name}. ${description}`)
        .join('. ');

      const priceText = formatPrice(item.priceUSD).replace('·', ', ');
      const priceLabel = translateKey("price", "Price", lang);
      const content = `${text.name}. ${text.description}. ${priceLabel}: ${priceText}. ${translateKey("ingredients", "Ingredients", lang)}: ${ingredientText}. ${translateKey("pairing", "Pairing", lang)}: ${text.pairing}. ${translateKey("intolerance", "Allergy notice", lang)}: ${text.intolerance}.`;
      const speechLang = getSpeechLang();
      const spokenContent = await translateForSpeech(content, lang, speechLang);

      const utterance = new SpeechSynthesisUtterance(spokenContent);
      utterance.rate = 0.88;
      utterance.pitch = 1;
      utterance.onend = () => {
        if (speechEndedByCommand) {
          resetAudioButtons();
          return;
        }
        continueMenuNarrationFrom(itemId);
      };
      utterance.onerror = () => {
        menuNarrationSequenceActive = false;
        resetAudioButtons();
      };

      voiceCursorItemId = itemId;
      voiceSequenceItemId = itemId;
      const bottomBtn = document.getElementById('bottomListenBtn');
      if (bottomBtn) {
        bottomBtn.classList.add('playing');
        pulseElement(bottomBtn, "premium-audio-pulse", 760);
        const bottomLabel = bottomBtn.querySelector('[data-i18n="voiceMenu"]');
        if (bottomLabel) bottomLabel.textContent = translateKey("stopAudio", "Stop", lang);
      }
      const button = document.getElementById(`speak-${itemId}`);
      if (button) {
        button.classList.add("speaking");
        pulseElement(button, "premium-audio-pulse", 760);
        const icon = button.querySelector(".sound-icon");
        const label = button.querySelector(".sound-label");
        if (icon) icon.textContent = "■";
        if (label) label.textContent = translateKey("stopAudio", "Stop", lang);
      }

      currentSpeechItemId = itemId;
      speakUtterance(utterance);
    }


    function startFloatingVoiceAssistant() {
      playMenuFromFirstDish();
    }

    function stopFloatingVoiceAssistant() {
      const btn = document.getElementById('floatingVoiceBtn');
      if (btn) btn.classList.remove('listening');
      stopMenuVoiceAssistant();
    }

    function setupFloatingVoiceButton() {
      const btn = document.getElementById('floatingVoiceBtn');
      if (!btn) return;
      const saved = localStorage.getItem('floatingVoiceBtnPosition');
      if (saved) {
        try {
          const pos = JSON.parse(saved);
          if (Number.isFinite(pos.left) && Number.isFinite(pos.top)) {
            btn.style.left = `${pos.left}px`;
            btn.style.top = `${pos.top}px`;
            btn.style.right = 'auto';
            btn.style.bottom = 'auto';
          }
        } catch (e) {}
      }

      let isDown = false;
      let moved = false;
      let startX = 0;
      let startY = 0;
      let startLeft = 0;
      let startTop = 0;

      btn.addEventListener('pointerdown', event => {
        isDown = true;
        moved = false;
        startX = event.clientX;
        startY = event.clientY;
        const rect = btn.getBoundingClientRect();
        startLeft = rect.left;
        startTop = rect.top;
        btn.setPointerCapture?.(event.pointerId);
        startFloatingVoiceAssistant();
      });

      btn.addEventListener('pointermove', event => {
        if (!isDown) return;
        const dx = event.clientX - startX;
        const dy = event.clientY - startY;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
        const nextLeft = Math.min(Math.max(8, startLeft + dx), window.innerWidth - btn.offsetWidth - 8);
        const nextTop = Math.min(Math.max(8, startTop + dy), window.innerHeight - btn.offsetHeight - 8);
        btn.style.left = `${nextLeft}px`;
        btn.style.top = `${nextTop}px`;
        btn.style.right = 'auto';
        btn.style.bottom = 'auto';
      });

      function finishPointer(event) {
        if (!isDown) return;
        isDown = false;
        btn.releasePointerCapture?.(event.pointerId);
        const rect = btn.getBoundingClientRect();
        localStorage.setItem('floatingVoiceBtnPosition', JSON.stringify({ left: rect.left, top: rect.top }));
        stopFloatingVoiceAssistant();
      }

      btn.addEventListener('pointerup', finishPointer);
      btn.addEventListener('pointercancel', finishPointer);
      btn.addEventListener('lostpointercapture', () => {
        if (!isDown) return;
        isDown = false;
        stopFloatingVoiceAssistant();
      });
    }

    function buildIngredientsText(item, lang) {
      const ingredients = item?.ingredients?.[lang] || {};
      return Object.entries(ingredients)
        .map(([name, description]) => `${name}: ${description}`)
        .join('\n\n');
    }

    function openDishInfo(itemId, type) {
      const item = menuItems.find(menuItem => menuItem.id === itemId);
      if (!item) return;
      const lang = getAppLang();
      const text = getDishText(item, lang);
      const titles = {
        ingredients: translateKey("ingredients", "Ingredients", lang),
        pairing: translateKey("pairing", "Pairing", lang),
        intolerance: translateKey("intolerance", "Allergy notice", lang)
      };
      const contents = {
        ingredients: buildIngredientsText(item, lang),
        pairing: text.pairing,
        intolerance: text.intolerance
      };
      showAppModal({
        title: titles[type] || text.name,
        text: contents[type] || '',
        confirmText: translateKey("ok", "OK", lang)
      });
    }

    function showIngredient(button, text) {
      const lang = getAppLang();
      showAppModal({ title: translateKey("ingredients", "Ingredients", lang), text: decodeURIComponent(text), confirmText: translateKey("ok", "OK", lang) });
    }


    function changeQty(itemId, amount) {
      const qtyElement = document.getElementById(`qty-${itemId}`);
      if (!qtyElement) return;
      const current = Number(qtyElement.textContent) || 1;
      const next = Math.max(1, current + amount);
      qtyElement.textContent = next;
    }

    function prefersReducedMotion() {
      return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    }

    function pulseElement(element, className = "premium-tap-pulse", duration = 520) {
      if (!element || prefersReducedMotion()) return;
      element.classList.remove(className);
      void element.offsetWidth;
      element.classList.add(className);
      setTimeout(() => element.classList.remove(className), duration);
    }

    function pulseSelector(selector, className = "premium-tap-pulse", duration = 520) {
      pulseElement(document.querySelector(selector), className, duration);
    }

    function showAppModal({ title, text, html, confirmText, cancelText, onConfirm, hideActions = false }) {
      const lang = getAppLang();
      appModalTitle.textContent = title || "";
      if (html) appModalText.innerHTML = html;
      else appModalText.textContent = text || "";
      appModalActions.innerHTML = "";

      if (hideActions) {
        appModalActions.hidden = true;
        appModalOverlay.classList.add("open");
        return;
      }

      appModalActions.hidden = false;

      if (cancelText) {
        const cancelButton = document.createElement("button");
        cancelButton.type = "button";
        cancelButton.className = "app-modal-cancel";
        cancelButton.textContent = cancelText;
        cancelButton.onclick = closeAppModal;
        appModalActions.appendChild(cancelButton);
      }

      const confirmButton = document.createElement("button");
      confirmButton.type = "button";
      confirmButton.className = "app-modal-confirm";
      confirmButton.textContent = confirmText || translateKey("ok", "OK", lang);
      confirmButton.onclick = () => {
        closeAppModal();
        if (typeof onConfirm === "function") onConfirm();
      };
      appModalActions.appendChild(confirmButton);

      appModalOverlay.classList.add("open");
    }

    function closeAppModal() {
      appModalOverlay.classList.remove("open");
    }

    function addToOrder(itemId, sourceButton) {
      const item = menuItems.find(menuItem => menuItem.id === itemId);
      if (!item) return;

      const lang = getAppLang();
      const qty = Number(document.getElementById(`qty-${itemId}`)?.textContent) || 1;
      const note = document.getElementById(`note-${itemId}`)?.value.trim() || "";
      const text = getDishText(item, lang);

      order.push({
        id: Date.now() + Math.random(),
        itemId,
        qty,
        note,
        priceUSD: item.priceUSD
      });

      document.getElementById(`note-${itemId}`).value = "";
      document.getElementById(`qty-${itemId}`).textContent = "1";
      updateOrderBar();
      pulseElement(sourceButton, "premium-add-success", 650);
      pulseElement(finishOrderBtn, "premium-cart-nudge", 900);
      showAppModal({
        title: translateKey("addedTitle", "Order added", lang),
        text: translateKey("addedMessage", "{qty}x {item} was added to your order.", lang)
          .replace("{qty}", qty)
          .replace("{item}", text.name),
        confirmText: translateKey("ok", "OK", lang)
      });
    }

    function getItemsTotalUSD(items) {
      return items.reduce((sum, item) => sum + (item.priceUSD * item.qty), 0);
    }

    function getOrderTotalUSD() {
      return getItemsTotalUSD(order);
    }

    function getConfirmedTotalUSD() {
      return getItemsTotalUSD(confirmedOrder);
    }

    function updateBillChip() {
      const totalUSD = getConfirmedTotalUSD();
      billChipTotal.textContent = formatPriceWithCurrencyCode(totalUSD);
    }

    function updateOrderBar() {
      const lang = getAppLang();
      const totalQty = order.reduce((sum, item) => sum + item.qty, 0);
      const confirmedQty = confirmedOrder.reduce((sum, item) => sum + item.qty, 0);
      const liveCount = document.getElementById('orderCount');
      if (liveCount) liveCount.textContent = totalQty;
      const finishLabel = finishOrderBtn?.querySelector('[data-i18n="finishOrder"]');
      if (finishLabel) finishLabel.textContent = translateKey("finishOrder", "Finish order", lang);
      finishOrderBtn?.classList.toggle('is-active', totalQty > 0);
      document.getElementById('bottomPayBtn')?.classList.toggle('is-active', confirmedQty > 0);
      bottomRewardsBtn?.classList.toggle('has-reward', hasPendingReward());
      updateBillChip();
    }

    function openOrderSummary(mode = "cart") {
      summaryMode = mode;
      const lang = getAppLang();
      const list = mode === "bill" ? confirmedOrder : order;
      const titleText = mode === "bill" ? translateKey("myBill", "My bill", lang) : translateKey("myOrder", "My order", lang);
      const emptyText = mode === "bill" ? translateKey("emptyBill", "There are no orders sent to the kitchen yet.", lang) : translateKey("emptyOrder", "Your order is still empty.", lang);
      const totalLabel = mode === "bill" ? translateKey("billTotal", "Bill total", lang) : translateKey("approximateTotal", "Estimated total", lang);

      summaryTitle.textContent = titleText;
      confirmOrderBtn.textContent = translateKey("sendOrderKitchen", "Send order to kitchen", lang);
      clearOrderBtn.textContent = `× ${translateKey("clearOrder", "Close order", lang)}`;

      if (!list.length) {
        orderSummaryList.innerHTML = `<p>${emptyText}</p>`;
        orderSummaryTotal.textContent = "";
        clearOrderBtn.hidden = !(mode === "cart" && order.length);
      } else {
        clearOrderBtn.hidden = mode !== "cart";
        orderSummaryList.innerHTML = list.map(orderItem => {
          const menuItem = menuItems.find(item => item.id === orderItem.itemId);
          const itemName = menuItem ? menuItem.texts[lang].name : orderItem.itemId;
          const itemTotalUSD = orderItem.priceUSD * orderItem.qty;

          return `
            <div class="summary-item">
              <strong>${orderItem.qty}x ${itemName}</strong>
              <small>${formatPrice(itemTotalUSD)}</small>
              ${orderItem.note ? `<p><strong>${translateKey("observation", "Note", lang)}:</strong> ${orderItem.note}</p>` : ""}
            </div>
          `;
        }).join("");

        const totalUSD = getItemsTotalUSD(list);
        if (mode === "bill") {
          const waiterTipUSD = totalUSD * WAITER_SERVICE_RATE;
          const finalTotalUSD = totalUSD + waiterTipUSD;
          orderSummaryTotal.innerHTML = `
            <div class="bill-total-breakdown">
              <span><b>${totalLabel}</b><strong>${formatPrice(totalUSD)}</strong></span>
              <span><b>${tText("waiterTipLabel", "Waiter 10%")}</b><strong>${formatPrice(waiterTipUSD)}</strong></span>
              <span class="bill-total-final"><b>${tText("totalWithService", "Total with service")}</b><strong>${formatPrice(finalTotalUSD)}</strong></span>
            </div>
          `;
        } else {
          orderSummaryTotal.textContent = `${totalLabel}: ${formatPrice(totalUSD)}`;
        }
      }

      confirmOrderBtn.style.display = mode === "cart" && order.length ? "block" : "none";
      
      const billActions = document.querySelector(".summary-bill-actions");
      if (billActions) billActions.style.display = mode === "bill" ? "flex" : "none";
      if (summaryPayBtn) summaryPayBtn.style.display = mode === "bill" ? "block" : "none";

      orderSummaryOverlay.classList.add("open");
    }

    function closeOrderSummary() {
      orderSummaryOverlay.classList.remove("open");
    }

    function clearOrder() {
      if (!order.length) return;
      order = [];
      updateOrderBar();
      openOrderSummary("cart");
    }

    function confirmOrder() {
      const lang = getAppLang();
      if (!order.length) {
        showAppModal({
          title: translateKey("myOrder", "My order", lang),
          text: translateKey("emptyOrder", "Your order is still empty.", lang),
          confirmText: translateKey("ok", "OK", lang)
        });
        return;
      }
      showAppModal({
        title: translateKey("confirm", "Confirm", lang),
        text: translateKey("confirmOrder", "Order sent to the kitchen.", lang),
        confirmText: translateKey("ok", "OK", lang),
        onConfirm: () => {
          confirmedOrder.push(...order.map(item => ({ ...item, sentAt: new Date().toISOString() })));
          order = [];
          updateOrderBar();
          pulseSelector(".bill-chip", "premium-bill-confirm", 900);
          closeOrderSummary();
        }
      });
      pulseElement(confirmOrderBtn, "premium-confirm-send", 700);
    }



    function getCustomer() {
      return getStoredJson("saborarteCustomer", null);
    }

    function saveCustomer(customer) {
      setStoredJson("saborarteCustomer", customer);
    }

    function generateRewardSequence() {
      const current = Math.max(0, getStoredNumber("saborarteRewardSequence", 0));
      const next = current + 1;
      setStoredString("saborarteRewardSequence", next);
      return next;
    }

    function createLoyaltyCard(sequence, stamps = 0, status = "active") {
      const now = new Date().toISOString();
      return {
        sequence,
        stamps: Math.max(0, Math.min(10, Math.floor(Number(stamps) || 0))),
        status,
        rewardCode: status === "completed" ? generateRewardCode() : "",
        createdAt: now,
        completedAt: status === "completed" ? now : "",
        redeemedAt: ""
      };
    }

    function normalizeLoyaltyCards(customer, persist = true) {
      if (!customer) return [];
      if (Array.isArray(customer.loyaltyCards) && customer.loyaltyCards.length) {
        customer.loyaltyCards = customer.loyaltyCards.map((card, index) => {
          const status = card.status || (Number(card.stamps) >= 10 ? "completed" : "active");
          return {
            sequence: Number(card.sequence) || index + 1,
            stamps: Math.max(0, Math.min(10, Math.floor(Number(card.stamps) || 0))),
            status,
            rewardCode: card.rewardCode || (status === "completed" ? generateRewardCode() : ""),
            createdAt: card.createdAt || new Date().toISOString(),
            completedAt: card.completedAt || (status === "completed" ? new Date().toISOString() : ""),
            redeemedAt: card.redeemedAt || ""
          };
        });
      } else {
        const legacyPending = Boolean(customer.rewardPending && customer.rewardCode);
        const legacyStamps = legacyPending ? 10 : Math.max(0, Math.floor(Number(customer.stamps) || 0));
        customer.loyaltyCards = [{
          sequence: 1,
          stamps: Math.min(10, legacyStamps),
          status: legacyPending ? "completed" : "active",
          rewardCode: legacyPending ? customer.rewardCode : "",
          createdAt: customer.createdAt || new Date().toISOString(),
          completedAt: legacyPending ? (customer.rewardCreatedAt || new Date().toISOString()) : "",
          redeemedAt: ""
        }];
      }
      if (!customer.loyaltyCards.some(card => card.status === "active")) {
        const nextSequence = Math.max(0, ...customer.loyaltyCards.map(card => Number(card.sequence) || 0)) + 1;
        customer.loyaltyCards.push(createLoyaltyCard(nextSequence, 0, "active"));
      }
      customer.stamps = getActiveLoyaltyCard(customer)?.stamps || 0;
      const pending = getCompletedLoyaltyCards(customer)[0];
      customer.rewardPending = Boolean(pending);
      customer.rewardCode = pending?.rewardCode || "";
      customer.rewardCreatedAt = pending?.completedAt || "";
      if (persist) saveCustomer(customer);
      return customer.loyaltyCards;
    }

    function getLoyaltyCards(customer = getCustomer()) {
      return normalizeLoyaltyCards(customer, true);
    }

    function getActiveLoyaltyCard(customer = getCustomer()) {
      const cards = customer?.loyaltyCards || [];
      return cards.find(card => card.status === "active") || cards[cards.length - 1] || null;
    }

    function getCompletedLoyaltyCards(customer = getCustomer()) {
      return (customer?.loyaltyCards || []).filter(card => card.status === "completed");
    }

    function getLoyaltyStamps() {
      const customer = getCustomer();
      getLoyaltyCards(customer);
      return Math.max(0, Number(getActiveLoyaltyCard(customer)?.stamps || 0));
    }

    function getVisibleLoyaltyStamps() {
      return Math.min(10, getLoyaltyStamps());
    }

    function setLoyaltyStamps(stamps) {
      const customer = getCustomer();
      if (!customer) return;
      getLoyaltyCards(customer);
      const active = getActiveLoyaltyCard(customer);
      if (active) active.stamps = Math.max(0, Math.min(10, Math.floor(Number(stamps) || 0)));
      customer.stamps = active?.stamps || 0;
      saveCustomer(customer);
    }

    function hasPendingReward() {
      const customer = getCustomer();
      getLoyaltyCards(customer);
      return getCompletedLoyaltyCards(customer).length > 0;
    }

    function generateRewardCode() {
      const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      let code = "";
      for (let i = 0; i < 8; i++) code += alphabet[Math.floor(Math.random() * alphabet.length)];
      const sequence = String(generateRewardSequence()).padStart(6, "0");
      return `SA-${sequence}-${code.slice(0,4)}-${code.slice(4)}`;
    }

    function ensurePendingRewardCode() {
      const customer = getCustomer();
      if (!customer) return "";
      getLoyaltyCards(customer);
      let card = getCompletedLoyaltyCards(customer)[0];
      if (!card) {
        card = getActiveLoyaltyCard(customer);
        if (!card) {
          card = createLoyaltyCard(1, 0, "active");
          customer.loyaltyCards.push(card);
        }
        card.stamps = 10;
        card.status = "completed";
        card.completedAt = card.completedAt || new Date().toISOString();
      }
      if (!card.rewardCode) card.rewardCode = generateRewardCode();
      customer.rewardPending = true;
      customer.rewardCode = card.rewardCode;
      customer.stamps = getActiveLoyaltyCard(customer)?.stamps || 0;
      customer.rewardCreatedAt = card.completedAt;
      saveCustomer(customer);
      return card.rewardCode;
    }

    function clearPendingReward() {
      const customer = getCustomer();
      if (!customer) return;
      getLoyaltyCards(customer);
      const card = getCompletedLoyaltyCards(customer)[0];
      if (card) {
        card.status = "redeemed";
        card.redeemedAt = new Date().toISOString();
      }
      const nextCompleted = getCompletedLoyaltyCards(customer)[0];
      customer.rewardPending = Boolean(nextCompleted);
      customer.rewardCode = nextCompleted?.rewardCode || "";
      customer.rewardCreatedAt = nextCompleted?.completedAt || "";
      customer.stamps = getActiveLoyaltyCard(customer)?.stamps || 0;
      saveCustomer(customer);
    }

    function applyLoyaltyStamps(earnedStamps) {
      const customer = getCustomer();
      let remaining = Math.max(0, Math.floor(Number(earnedStamps) || 0));
      if (!customer || remaining <= 0) return { completedCards: [], activeStamps: getVisibleLoyaltyStamps() };
      getLoyaltyCards(customer);
      const completedCards = [];
      while (remaining > 0) {
        let active = getActiveLoyaltyCard(customer);
        if (!active || active.status !== "active") {
          const nextSequence = Math.max(0, ...customer.loyaltyCards.map(card => Number(card.sequence) || 0)) + 1;
          active = createLoyaltyCard(nextSequence, 0, "active");
          customer.loyaltyCards.push(active);
        }
        const space = 10 - active.stamps;
        const add = Math.min(space, remaining);
        active.stamps += add;
        remaining -= add;
        if (active.stamps >= 10) {
          active.stamps = 10;
          active.status = "completed";
          active.rewardCode = active.rewardCode || generateRewardCode();
          active.completedAt = active.completedAt || new Date().toISOString();
          completedCards.push(active);
          const nextSequence = Math.max(0, ...customer.loyaltyCards.map(card => Number(card.sequence) || 0)) + 1;
          customer.loyaltyCards.push(createLoyaltyCard(nextSequence, 0, "active"));
        }
      }
      const pending = getCompletedLoyaltyCards(customer)[0];
      customer.rewardPending = Boolean(pending);
      customer.rewardCode = pending?.rewardCode || "";
      customer.rewardCreatedAt = pending?.completedAt || "";
      customer.stamps = getActiveLoyaltyCard(customer)?.stamps || 0;
      saveCustomer(customer);
      return { completedCards, activeStamps: customer.stamps };
    }


    function updateLoginChip() {
      const lang = getAppLang();
      const t = getTranslator(lang);
      const customer = getCustomer();
      if (customer) {
        loginBtn.classList.add("connected");
        const label = customer.phone ? customer.phone.replace(/\D/g, "").slice(-4) : t.myAccount;
        loginBtn.innerHTML = `<span>👤</span><b>${t.userAccess} ${label ? "• " + label : ""}</b>`;
      } else {
        loginBtn.classList.remove("connected");
        loginBtn.innerHTML = `<span>👤</span><b>${t.login}</b>`;
      }
      bottomRewardsBtn?.classList.toggle('has-reward', hasPendingReward());
    }

    function logoutCustomer() {
      localStorage.removeItem("saborarteCustomer");
      updateLoginChip();
      renderLogin("welcome");
    }

    function openLogin(step = "welcome") {
      loginOverlay.classList.add("open");
      renderLogin(step);
    }

    function closeLogin() {
      loginOverlay.classList.remove("open");
    }

    function renderLogin(step = "welcome") {
      const lang = getAppLang();
      const t = getTranslator(lang);
      const customer = getCustomer();
      const isFirstVisitStep = step === "firstVisit";
      loginOverlay.dataset.step = isFirstVisitStep ? "welcome" : step;
      loginTitle.textContent = t.loginTitle;
      loginSubtitle.textContent = t.loginSubtitle;

      if (step === "welcome" || isFirstVisitStep) {
        if (customer) {
          loginTitle.textContent = t.myAccount;
          loginSubtitle.textContent = `${t.loggedStatus} • ${customer.phone || ''}`;
          loginContent.innerHTML = `
            <div class="login-options login-account-options">
              <button class="login-option account-option active" type="button" onclick="renderLogin('loyalty')">
                <span class="login-option-icon outline-star-icon">☆</span><div>${t.accessLoyalty}</div>
              </button>
              <button class="login-option account-option" type="button" onclick="renderLogin('admin')">
                <span class="login-option-icon">⚙</span><div>${t.adminAccess}</div>
              </button>
              <button class="account-logout-btn" type="button" onclick="logoutCustomer()">${t.logout}</button>
            </div>
          `;
          return;
        }
        loginTitle.textContent = t.loginTitle;
        loginSubtitle.textContent = t.loginSubtitle;
        loginContent.innerHTML = `
          <div class="login-welcome-eyebrow">${t.welcomeLabel}</div>
          <div class="loyalty-card login-welcome-card">
            <span class="loyalty-crown">♕</span>
            <strong>${t.loyaltyTitle}</strong>
            <small>${t.rewardText}</small>
            ${renderStamps(0)}
          </div>
          <div class="login-continue-label">${t.selectAccessType}</div>
          <div class="login-options">
            <button class="login-option" type="button" onclick="renderLogin('clientPhone')">
              <span class="login-option-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4" /><path d="M5.5 20a6.5 6.5 0 0 1 13 0" /></svg></span><div>${isFirstVisitStep ? t.firstVisitRegisterTitle : tText("customerTitle", "Sou cliente")}</div><small>${tText("customerDesc", "Entre com sua conta e acumule benefícios.")}</small><b>${isFirstVisitStep ? t.registerButton : t.accessButton}</b>
            </button>
            <button class="login-option" type="button" onclick="closeLogin()">
              <span class="login-option-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h14" /><path d="M12 6l6 6-6 6" /></svg></span><div>${tText("guestTitle", "Continuar como convidado")}</div><small>${tText("guestDesc", "Aproveite o cardápio sem os benefícios.")}</small><b>${tText("guestButton", "Continuar")}</b>
            </button>
            <button class="login-option" type="button" onclick="renderLogin('admin')">
              <span class="login-option-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /><path d="M12 14.5v2" /></svg></span><div>${t.adminAccess}</div><small>${tText("adminAccessDesc", "Acesso exclusivo para gestão do sistema.")}</small><b>${t.accessButton}</b>
            </button>
          </div>
        `;
        return;
      }

      if (step === "clientPhone") {
        loginTitle.textContent = t.clientRegister;
        loginSubtitle.textContent = t.loyaltySubtitle;
        loginContent.innerHTML = `
          <div class="login-field">
            <label>${t.whatsapp}</label>
            <input id="clientPhoneInput" type="tel" placeholder="+55 12 99999-9999" autocomplete="tel">
          </div>
          <div class="login-form-actions">
            <button class="login-secondary" type="button" onclick="renderLogin('welcome')">${t.cancel}</button>
            <button class="login-primary" type="button" onclick="goClientPassword()">${t.ok}</button>
          </div>
        `;
        return;
      }

      if (step === "clientPassword") {
        loginTitle.textContent = t.createPassword;
        loginSubtitle.textContent = t.accessLoyalty;
        const phone = sessionStorage.getItem("pendingClientPhone") || "";
        loginContent.innerHTML = `
          <div class="login-field">
            <label>${t.whatsapp}</label>
            <input value="${phone}" disabled>
          </div>
          <div class="login-field">
            <label>${t.password}</label>
            <input id="clientPasswordInput" type="password" placeholder="••••••" autocomplete="new-password">
          </div>
          <div class="login-form-actions">
            <button class="login-secondary" type="button" onclick="renderLogin('clientPhone')">${t.cancel}</button>
            <button class="login-primary" type="button" onclick="finishClientLogin()">${t.accessButton || t.ok}</button>
          </div>
        `;
        return;
      }

      if (step === "loyalty") {
        loginTitle.textContent = t.loggedAsClient;
        loginSubtitle.textContent = t.rewardText;
        loginContent.innerHTML = `
          ${renderLoyaltyStatus(t)}
          <button class="login-primary" type="button" onclick="closeLogin()">${t.ok}</button>
        `;
        hydrateRewardQrCodes();
        setTimeout(hydrateRewardQrCodes, 80);
        return;
      }

      if (step === "admin") {
        loginTitle.textContent = t.adminAccess;
        loginSubtitle.textContent = t.demoWhatsappHint;
        loginContent.innerHTML = `
          <div class="login-field">
            <label>${t.adminWhatsapp}</label>
            <input id="adminWhatsappInput" type="tel" placeholder="+55 12 99999-9999" autocomplete="tel">
          </div>
          <div class="login-field">
            <label>${t.adminPassword}</label>
            <input id="adminPasswordInput" type="password" placeholder="••••••" autocomplete="current-password">
          </div>
          <div class="login-form-actions">
            <button class="login-secondary" type="button" onclick="renderLogin('welcome')">${t.cancel}</button>
            <button class="login-primary" type="button" onclick="finishAdminLogin()">${t.adminLoginButton}</button>
          </div>
          <button class="forgot-password-btn" type="button" onclick="renderLogin('recoverPhone')">${t.forgotPassword}</button>
        `;
        return;
      }

      if (step === "recoverPhone") {
        loginTitle.textContent = t.recoverTitle;
        loginSubtitle.textContent = t.recoverSubtitle;
        loginContent.innerHTML = `
          <div class="login-field">
            <label>${t.adminWhatsapp}</label>
            <input id="recoverPhoneInput" type="tel" placeholder="+55 12 99999-9999" autocomplete="tel">
          </div>
          <div class="login-form-actions">
            <button class="login-secondary" type="button" onclick="renderLogin('admin')">${t.cancel}</button>
            <button class="login-primary" type="button" onclick="sendRecoveryCode()">${t.sendCode}</button>
          </div>
        `;
        return;
      }

      if (step === "recoverCode") {
        loginTitle.textContent = t.codeSent;
        loginSubtitle.textContent = t.codeSentText;
        const phone = sessionStorage.getItem("recoverAdminPhone") || "";
        loginContent.innerHTML = `
          <div class="recovery-code-box">${phone}</div>
          <div class="login-field">
            <label>${t.recoveryCode}</label>
            <input id="recoverCodeInput" inputmode="numeric" placeholder="123456">
          </div>
          <div class="login-field">
            <label>${t.newPassword}</label>
            <input id="recoverNewPasswordInput" type="password" placeholder="••••••">
          </div>
          <div class="login-form-actions">
            <button class="login-secondary" type="button" onclick="renderLogin('admin')">${t.cancel}</button>
            <button class="login-primary" type="button" onclick="finishPasswordRecovery()">${t.confirmRecovery}</button>
          </div>
        `;
        return;
      }

      if (step === "backoffice") {
        loginTitle.textContent = t.backOfficeTitle;
        loginSubtitle.textContent = t.backOfficeSoon;
        loginContent.innerHTML = `
          <div class="login-mini-list">
            <div>📋 ${tText("menuMediaFeature", "Menu, categories, dishes, photos and videos")}</div>
            <div>🧾 ${t.backOfficeOrdersFeature}</div>
            <div>📦 ${tText("stockFeature", "Stock, entries and exits")}</div>
            <div>💰 ${tText("revenueFeature", "Daily revenue and reports")}</div>
            <div>⭐ ${tText("loyaltyFeature", "Loyalty program and rewards")}</div>
          </div>
          <div class="login-field">
            <label>${t.redeemCodeLabel}</label>
            <input id="adminRedeemCodeInput" placeholder="ABCD-1234" autocomplete="off">
          </div>
          <button class="login-primary" type="button" onclick="confirmRewardRedemption()">${t.confirmRedemption}</button>
          <button class="login-secondary full-row" type="button" onclick="closeLogin()">${t.ok}</button>
        `;
      }
    }

    function renderStamps(activeCount) {
      const visible = Math.max(0, Math.min(10, Number(activeCount) || 0));
      const cloverIcon = '<svg class="stamp-clover" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="8.2" cy="8.1" rx="3.2" ry="4.4" transform="rotate(-42 8.2 8.1)"></ellipse><ellipse cx="15.8" cy="8.1" rx="3.2" ry="4.4" transform="rotate(42 15.8 8.1)"></ellipse><ellipse cx="8.5" cy="14.3" rx="3.2" ry="4.4" transform="rotate(42 8.5 14.3)"></ellipse><ellipse cx="15.5" cy="14.3" rx="3.2" ry="4.4" transform="rotate(-42 15.5 14.3)"></ellipse><path d="M12 15.5c.2 2.1-.8 3.9-2.8 5.4"></path></svg>';
      return `<div class="stamp-grid">${Array.from({ length: 10 }, (_, i) => `<div class="stamp ${i < visible ? 'active' : ''}">${i < visible ? cloverIcon : i + 1}</div>`).join("")}</div>`;
    }

    function renderLoyaltyStatus(t) {
      const customer = getCustomer();
      const cards = getLoyaltyCards(customer).filter(card => card.status !== "redeemed");
      const completedCount = cards.filter(card => card.status === "completed").length;
      const html = `
        <div class="loyalty-cards-stack">
          ${completedCount ? `<div class="loyalty-stack-title">${t.rewardCompletedCards}: ${completedCount}</div>` : ""}
          ${cards.map(card => {
            const isComplete = card.status === "completed";
            const isRedeemed = card.status === "redeemed";
            const stamps = isComplete || isRedeemed ? 10 : Math.max(0, Math.min(10, Number(card.stamps) || 0));
            return `
              <div class="loyalty-card ${isComplete ? "loyalty-card-complete" : ""}">
                <strong>${t.rewardCardNumber} ${card.sequence}</strong>
                <small>${stamps} / 10 ${t.stamps}</small>
                ${renderStamps(stamps)}
                ${isComplete ? `
                  <div class="pending-reward-box">
                    <strong>🏆 ${t.pendingRewardNotice}</strong>
                    <div class="reward-qr-box" data-reward-code="${card.rewardCode}" data-reward-sequence="${Number(card.sequence)}"></div>
                    <span class="reward-qr-hint">${t.rewardQrInstruction || t.rewardPendingText}</span>
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}
        </div>
      `;
      return html;
    }

    function getRewardQrUrl(card) {
      return buildRewardQrUrl(window.location.href, card);
    }

    async function hydrateRewardQrCodes() {
      const boxes = Array.from(document.querySelectorAll(".reward-qr-box[data-reward-code]"));
      if (!boxes.length) return;
      boxes.forEach(async box => {
        if (box.dataset.ready === "1") return;
        const customer = getCustomer();
        getLoyaltyCards(customer);
        const card = customer?.loyaltyCards?.find(item => String(item.rewardCode) === box.dataset.rewardCode);
        if (!card) return;
        box.dataset.ready = "1";
        const canvas = document.createElement("canvas");
        box.textContent = "";
        box.appendChild(canvas);
        try {
          await renderRewardQrCanvas(canvas, getRewardQrUrl(card), {
            width: 136,
            margin: 1,
            color: { dark: "#1a1207", light: "#f5d991" }
          });
        } catch {
          box.textContent = card.rewardCode;
        }
      });
    }

    function redeemRewardByCode(code) {
      const customer = getCustomer();
      if (!customer || !code) return false;
      getLoyaltyCards(customer);
      const card = customer.loyaltyCards.find(item => item.status === "completed" && String(item.rewardCode).toUpperCase() === String(code).toUpperCase());
      if (!card) return false;
      card.status = "redeemed";
      card.redeemedAt = new Date().toISOString();
      const pending = getCompletedLoyaltyCards(customer)[0];
      customer.rewardPending = Boolean(pending);
      customer.rewardCode = pending?.rewardCode || "";
      customer.rewardCreatedAt = pending?.completedAt || "";
      customer.stamps = getActiveLoyaltyCard(customer)?.stamps || 0;
      saveCustomer(customer);
      updateLoginChip();
      if (loginOverlay.classList.contains("open")) renderLogin("loyalty");
      return true;
    }

    function showScannedRewardFromUrl() {
      const params = new URLSearchParams(window.location.search);
      const code = params.get("rewardCode");
      if (!code) return;
      const lang = getAppLang();
      const t = getTranslator(lang);
      const cardNumber = params.get("rewardCard") || "";
      showAppModal({
        title: t.rewardScannedTitle || t.rewardPendingTitle,
        html: `
          <span class="scanned-reward-visual" aria-hidden="true">🎁</span>
          <strong class="scanned-reward-card">${t.rewardCardNumber} ${cardNumber}</strong>
          <span>${t.rewardScannedText || t.rewardWinText}</span>
        `,
        confirmText: t.confirmRedemption,
        onConfirm: () => {
          const ok = redeemRewardByCode(code);
          showAppModal({
            title: t.rewardPendingTitle,
            text: ok ? t.redemptionOk : t.redemptionInvalid,
            confirmText: t.ok,
            hideActions: true
          });
          const cleanUrl = new URL(window.location.href);
          cleanUrl.searchParams.delete("rewardCode");
          cleanUrl.searchParams.delete("rewardCard");
          window.history.replaceState({}, "", cleanUrl.toString());
        }
      });
    }

    function goClientPassword() {
      const input = document.getElementById("clientPhoneInput");
      const phone = input?.value.trim();
      if (!phone) return input?.focus();
      sessionStorage.setItem("pendingClientPhone", phone);
      renderLogin("clientPassword");
    }

    function finishClientLogin() {
      const password = document.getElementById("clientPasswordInput")?.value.trim();
      if (!password) return document.getElementById("clientPasswordInput")?.focus();
      const phone = sessionStorage.getItem("pendingClientPhone") || "";
      const existing = getCustomer();
      const nextCustomer = {
        phone,
        password,
        stamps: existing?.stamps || 0,
        rewardPending: existing?.rewardPending || false,
        rewardCode: existing?.rewardCode || "",
        rewardCreatedAt: existing?.rewardCreatedAt || "",
        loyaltyCards: existing?.loyaltyCards || null,
        createdAt: existing?.createdAt || new Date().toISOString(),
        lastLoginAt: new Date().toISOString()
      };
      normalizeLoyaltyCards(nextCustomer, false);
      saveCustomer(nextCustomer);
      updateLoginChip();
      renderLogin("loyalty");
    }

    function finishAdminLogin() {
      const lang = getAppLang();
      const whatsapp = document.getElementById("adminWhatsappInput")?.value.trim();
      const password = document.getElementById("adminPasswordInput")?.value.trim();
      if (!whatsapp) return document.getElementById("adminWhatsappInput")?.focus();
      const savedPassword = localStorage.getItem("saborarteAdminPassword") || "admin123";
      if (password !== savedPassword) {
        showAppModal({ title: translateKey("adminAccess", translateKey("adminLogin", "Administrator", lang), lang), text: translateKey("invalidAdmin", "Invalid administrator password.", lang), confirmText: translateKey("ok", "OK", lang) });
        return;
      }
      renderLogin("backoffice");
    }

    function sendRecoveryCode() {
      const input = document.getElementById("recoverPhoneInput");
      const phone = input?.value.trim();
      if (!phone) return input?.focus();
      sessionStorage.setItem("recoverAdminPhone", phone);
      sessionStorage.setItem("recoverAdminCode", "123456");
      renderLogin("recoverCode");
    }

    function finishPasswordRecovery() {
      const lang = getAppLang();
      const code = document.getElementById("recoverCodeInput")?.value.trim();
      const newPassword = document.getElementById("recoverNewPasswordInput")?.value.trim();
      if (code !== (sessionStorage.getItem("recoverAdminCode") || "123456")) return document.getElementById("recoverCodeInput")?.focus();
      if (!newPassword) return document.getElementById("recoverNewPasswordInput")?.focus();
      localStorage.setItem("saborarteAdminPassword", newPassword);
      showAppModal({
        title: translateKey("passwordRecovered", "Password recovered", lang),
        text: translateKey("passwordRecoveredText", "Password updated successfully. Please log in again.", lang),
        confirmText: translateKey("ok", "OK", lang),
        onConfirm: () => renderLogin("admin")
      });
    }

    function launchConfetti() {
      if (!rewardOverlay) return;
      rewardOverlay.querySelectorAll(".confetti-piece").forEach(piece => piece.remove());
      const colors = ["#f3cc7c", "#c4933f", "#fff2b9", "#ffffff", "#d7a84e", "#ffd76a"];
      for (let i = 0; i < 74; i++) {
        const piece = document.createElement("span");
        piece.className = "confetti-piece";
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.background = colors[i % colors.length];
        piece.style.animationDuration = `${2.4 + Math.random() * 2.4}s`;
        piece.style.animationDelay = `${Math.random() * .42}s`;
        piece.style.setProperty("--confetti-drift", `${-120 + Math.random() * 240}px`);
        piece.style.transform = `rotate(${Math.random() * 180}deg)`;
        rewardOverlay.appendChild(piece);
      }
      for (let i = 0; i < 34; i++) {
        const piece = document.createElement("span");
        piece.className = "confetti-piece confetti-burst";
        piece.style.left = "50%";
        piece.style.top = "48%";
        piece.style.background = colors[i % colors.length];
        piece.style.animationDelay = `${Math.random() * .16}s`;
        piece.style.setProperty("--burst-x", `${-170 + Math.random() * 340}px`);
        piece.style.setProperty("--burst-y", `${-210 + Math.random() * 170}px`);
        piece.style.setProperty("--burst-rotate", `${180 + Math.random() * 540}deg`);
        rewardOverlay.appendChild(piece);
      }
    }

    function showRewardModal() {
      const lang = getAppLang();
      const t = getTranslator(lang);
      ensurePendingRewardCode();
      rewardTitle.textContent = t.rewardTitleWin;
      rewardText.textContent = t.rewardWinText;
      rewardCodeBox.textContent = "";
      rewardCloseBtn.textContent = t.rewardClose;
      rewardRedeemBtn.textContent = t.myRewards || t.rewardRedeem;
      launchConfetti();
      rewardOverlay.classList.add("open");
      updateLoginChip();
    }

    function closeRewardModal() {
      rewardOverlay.classList.remove("open");
      rewardOverlay.querySelectorAll(".confetti-piece").forEach(piece => piece.remove());
      updateLoginChip();
      if (loginOverlay.classList.contains("open")) renderLogin("loyalty");
    }

    function confirmRewardRedemption() {
      const lang = getAppLang();
      const t = getTranslator(lang);
      const code = document.getElementById("adminRedeemCodeInput")?.value.trim().toUpperCase();
      if (redeemRewardByCode(code)) {
        updateLoginChip();
        showAppModal({ title: t.rewardPendingTitle, text: t.redemptionOk, confirmText: t.ok, onConfirm: () => renderLogin("backoffice") });
      } else {
        showAppModal({ title: t.rewardPendingTitle, text: t.redemptionInvalid, confirmText: t.ok });
      }
    }

    function handlePayBill() {
      openOrderSummary("bill");
    }

    function continueToPayment() {
      closeOrderSummary();
      const lang = getAppLang();
      const t = getTranslator(lang);
      const totalUSD = getConfirmedTotalUSD();
      const customer = getCustomer();

      const earnedStamps = customer ? Math.floor(totalUSD / LOYALTY_VALUE_PER_STAMP_USD) : 0;
      let completedCards = [];

      if (customer && earnedStamps > 0) {
        completedCards = applyLoyaltyStamps(earnedStamps).completedCards;
        updateLoginChip();
      }

      if (totalUSD > 0) {
        confirmedOrder = [];
        updateOrderBar();
      }

      if (completedCards.length) {
        showRewardModal();
        return;
      }

      showAppModal({
        title: t.payBill,
        text: earnedStamps > 0
          ? `${t.paymentRedirect} +${earnedStamps} ${t.stamps}. ${t.loyaltyTitle}: ${getVisibleLoyaltyStamps()}/10.`
          : t.paymentRedirect,
        confirmText: t.ok,
        hideActions: true
      });
    }

    const translatorState = {
      recognition: null,
      active: false,
      text: "",
      side: null,
      error: false,
      holding: false,
      permission: "unknown",
      permissionPromise: null,
      lastToggleAt: 0
    };

    function getSpeechRecognitionConstructor() {
      return window.SpeechRecognition || window.webkitSpeechRecognition || null;
    }

    function setTranslatorStatus(key, fallback, extraText = "") {
      if (!translatorStatus) return;
      const lang = getAppLang();
      const text = translateKey(key, fallback, lang);
      translatorStatus.textContent = extraText ? `${text}: ${extraText}` : text;
    }

    function stopTranslatorRecognition() {
      translatorState.holding = false;
      if (!translatorState.recognition) return;
      try {
        translatorState.recognition.stop();
      } catch {}
    }

    async function ensureTranslatorMicrophonePermission() {
      if (translatorState.permission === "granted") return true;
      if (translatorState.permissionPromise) return translatorState.permissionPromise;
      if (!window.isSecureContext) {
        translatorState.permission = "denied";
        setTranslatorStatus(
          "translatorSecureContextError",
          "The browser blocked the microphone because this access is not secure. Open with HTTPS or localhost to enable permission."
        );
        return false;
      }
      if (!navigator.mediaDevices?.getUserMedia) {
        translatorState.permission = "denied";
        return false;
      }
      setTranslatorStatus("translatorPermissionPrompt", "Allow microphone access to use the translator.");
      translatorState.permissionPromise = navigator.mediaDevices.getUserMedia({ audio: true })
        .then(stream => {
          stream.getTracks().forEach(track => track.stop());
          translatorState.permission = "granted";
          return true;
        })
        .catch(() => {
          translatorState.permission = "denied";
          return false;
        })
        .finally(() => {
          translatorState.permissionPromise = null;
        });
      try {
        return await translatorState.permissionPromise;
      } catch {
        return false;
      }
    }

    function closeTranslatorPopover() {
      translatorPopover?.classList.remove("open");
      bottomTranslatorBtn?.classList.remove("is-active");
      stopTranslatorRecognition();
    }

    async function toggleTranslatorPopover() {
      if (!translatorPopover || !bottomTranslatorBtn) return;
      const now = Date.now();
      if (now - translatorState.lastToggleAt < 280) return;
      translatorState.lastToggleAt = now;
      const isOpen = translatorPopover.classList.toggle("open");
      bottomTranslatorBtn.classList.toggle("is-active", isOpen);
      if (isOpen) {
        setTranslatorStatus(
          !window.isSecureContext ? "translatorSecureContextError" : "translatorHoldHint",
          !window.isSecureContext
            ? "The browser blocked the microphone because this access is not secure. Open with HTTPS or localhost to enable permission."
            : "Press and hold to speak."
        );
      } else {
        stopTranslatorRecognition();
      }
    }

    async function startTranslatorRecognition(side) {
      if (!translatorPopover?.classList.contains("open")) return;
      if (translatorState.holding || translatorState.active) return;
      const Recognition = getSpeechRecognitionConstructor();
      if (!Recognition) {
        setTranslatorStatus("translatorUnsupported", "Voice recognition is not available in this browser. Try Chrome on Android.");
        return;
      }
      stopTranslatorRecognition();
      translatorState.holding = true;
      setTranslatorStatus("translatorListening", "Listening...");
      const microphoneAllowed = await ensureTranslatorMicrophonePermission();
      if (!translatorState.holding) return;
      if (!microphoneAllowed) {
        translatorState.active = false;
        translatorState.error = true;
        setTranslatorStatus(
          !window.isSecureContext ? "translatorSecureContextError" : "translatorMicError",
          !window.isSecureContext
            ? "The browser blocked the microphone because this access is not secure. Open with HTTPS or localhost to enable permission."
            : "The microphone could not be activated. Check permission and try again."
        );
        return;
      }
      const recognition = new Recognition();
      translatorState.recognition = recognition;
      translatorState.active = true;
      translatorState.text = "";
      translatorState.side = side;
      translatorState.error = false;
      recognition.lang = getSpeechLocale();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.onresult = event => {
        const transcript = Array.from(event.results)
          .map(result => result[0]?.transcript || "")
          .join(" ")
          .trim();
        translatorState.text = transcript;
        if (transcript) setTranslatorStatus("translatorSimulated", "Simulated translation", transcript);
      };
      recognition.onerror = () => {
        translatorState.active = false;
        translatorState.error = true;
        setTranslatorStatus("translatorMicError", "The microphone could not be activated. Check permission and try again.");
      };
      recognition.onend = () => {
        const spoken = translatorState.text.trim();
        translatorState.active = false;
        translatorState.recognition = null;
        if (translatorState.error) return;
        if (spoken) {
          setTranslatorStatus("translatorSimulated", "Simulated translation", spoken);
        } else {
          setTranslatorStatus("translatorNoSpeech", "I could not understand the audio. Please try again.");
        }
      };
      try {
        recognition.start();
        setTranslatorStatus("translatorListening", "Listening...");
      } catch {
        translatorState.active = false;
        translatorState.recognition = null;
        translatorState.error = true;
        setTranslatorStatus("translatorMicError", "The microphone could not be activated. Check permission and try again.");
      }
    }

    function bindTranslatorHoldButton(button, side) {
      if (!button) return;
      let pressed = false;
      const start = event => {
        event.preventDefault();
        if (pressed) return;
        pressed = true;
        button.classList.add("is-listening");
        startTranslatorRecognition(side);
      };
      const stop = event => {
        event.preventDefault();
        if (!pressed) return;
        pressed = false;
        button.classList.remove("is-listening");
        stopTranslatorRecognition();
      };
      if (window.PointerEvent) {
        button.addEventListener("pointerdown", start);
        button.addEventListener("pointerup", stop);
        button.addEventListener("pointercancel", stop);
        button.addEventListener("lostpointercapture", stop);
      } else {
        button.addEventListener("touchstart", start, { passive: false });
        button.addEventListener("touchend", stop, { passive: false });
        button.addEventListener("touchcancel", stop, { passive: false });
        button.addEventListener("mousedown", start);
        button.addEventListener("mouseup", stop);
        button.addEventListener("mouseleave", stop);
      }
    }

    let renderLanguageReadyToken = 0;

    async function renderWhenLanguageReady() {
      const token = ++renderLanguageReadyToken;
      const lang = getAppLang();
      const ready = isLanguageReady(lang) && isMenuLanguageReady(lang);
      if (!ready) showLanguageLoading(lang);
      await ensureUiLanguageAssets(lang);
      await ensureMenuLanguageAssets(lang);
      if (token !== renderLanguageReadyToken || getAppLang() !== lang) return;
      hideLanguageLoading();
      render();
    }

    function render() {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      if (typeof stopMenuVoiceAssistant === 'function') stopMenuVoiceAssistant();
      if (typeof resetAudioButtons === 'function') resetAudioButtons();
      const lang = getAppLang();
      renderCountries();
      renderCategoryBar();
      translateStaticTexts();
      renderMenu();
      setupCarouselAutoplay();
      setupAudioFollowSwipe();
      updateOrderBar();
      updateLoginChip();
      if (orderSummaryOverlay.classList.contains("open")) openOrderSummary(summaryMode);
      if (loginOverlay.classList.contains("open")) renderLogin(loginOverlay.dataset.step || "welcome");
      if (rewardOverlay.classList.contains("open")) {
        const t = getTranslator(lang);
        rewardTitle.textContent = t.rewardTitleWin;
        rewardText.textContent = t.rewardWinText;
        rewardCloseBtn.textContent = t.rewardClose;
        rewardRedeemBtn.textContent = t.myRewards || t.rewardRedeem;
        rewardCodeBox.textContent = "";
      }
      if (translatorPopover?.classList.contains("open") && !translatorState.active) {
        setTranslatorStatus("translatorHoldHint", "Press and hold to speak.");
      }
    }

    Object.assign(window, {
      addToOrder,
      changeQty,
      closeLogin,
      confirmRewardRedemption,
      finishAdminLogin,
      finishClientLogin,
      finishPasswordRecovery,
      goClientPassword,
      logoutCustomer,
      moveCarousel,
      moveCategoryRow,
      openDishInfo,
      openYoutubeModal,
      renderWhenLanguageReady,
      renderLogin,
      saborarteResolveLocale: resolveLocale,
      sendRecoveryCode,
      toggleDishAudio,
      toggleMenuVoiceAssistant
    });

    function toggleCountryPicker(select, list, otherSelect) {
      if (!select || !list) return;
      select.classList.toggle("open");
      otherSelect?.classList.remove("open");
      if (select.classList.contains("open")) {
        setTimeout(() => list.querySelector(".country-filter-input")?.focus(), 30);
      }
    }

    async function toggleForceEnglish(event) {
      event.stopPropagation();
      forceEnglishLanguage = !forceEnglishLanguage;
      sessionStorage.setItem("saborarteForceEnglishLanguage", forceEnglishLanguage ? "1" : "0");
      countrySelect?.classList.remove("open");
      introCountrySelect?.classList.remove("open");
      await renderWhenLanguageReady();
    }

    if (countrySearch) {
      countrySearch.onclick = () => toggleCountryPicker(countrySelect, countryList, introCountrySelect);
    }

    if (introCountrySearch) {
      introCountrySearch.onclick = () => toggleCountryPicker(introCountrySelect, introCountryList, countrySelect);
    }

    if (languageResetBtn) {
      languageResetBtn.onclick = toggleForceEnglish;
    }

    if (introLanguageResetBtn) {
      introLanguageResetBtn.onclick = toggleForceEnglish;
    }

    document.addEventListener("click", event => {
      if (countrySelect && !countrySelect.contains(event.target)) {
        countrySelect.classList.remove("open");
      }
      if (introCountrySelect && !introCountrySelect.contains(event.target)) {
        introCountrySelect.classList.remove("open");
      }
    });

    document.querySelector("[data-i18n='callWaiter']").onclick = () => {
      const lang = getAppLang();
      showAppModal({ title: translateKey("callWaiter", "Call waiter", lang), text: translateKey("waiterCalled", "Waiter called.", lang), confirmText: translateKey("ok", "OK", lang), hideActions: true });
    };

    document.querySelector("[data-i18n='payBill']").onclick = handlePayBill;
    const bottomListenBtn = document.getElementById('bottomListenBtn');
    const bottomWaiterBtn = document.getElementById('bottomWaiterBtn');
    const bottomPayBtn = document.getElementById('bottomPayBtn');
    if (bottomTranslatorBtn) bottomTranslatorBtn.onclick = event => {
      event.stopPropagation();
      toggleTranslatorPopover();
    };
    bindTranslatorHoldButton(translatorStaffBtn, "staff");
    bindTranslatorHoldButton(translatorCustomerBtn, "customer");
    translatorPopover?.addEventListener("click", event => event.stopPropagation());
    if (bottomListenBtn) bottomListenBtn.onclick = async () => {
      if (!hasSpeechSynthesisSupport()) {
        showAudioCompatibilityMessage("audio");
        return;
      }
      if (window.speechSynthesis.speaking || currentSpeechItemId) {
        stopMenuVoiceAssistant();
        speechEndedByCommand = true;
        menuNarrationSequenceActive = false;
        window.speechSynthesis.cancel();
        resetAudioButtons();
        return;
      }
      await playMenuFromFirstDish();
    };
    if (bottomWaiterBtn) bottomWaiterBtn.onclick = () => {
      const lang = getAppLang();
      showAppModal({ title: translateKey("callWaiter", "Call waiter", lang), text: translateKey("waiterCalled", "Waiter called.", lang), confirmText: translateKey("ok", "OK", lang), hideActions: true });
    };
    if (bottomPayBtn) bottomPayBtn.onclick = handlePayBill;
    if (bottomRewardsBtn) bottomRewardsBtn.onclick = () => {
      openLogin(getCustomer() ? "loyalty" : "welcome");
    };

    document.addEventListener("click", event => {
      if (!translatorPopover?.classList.contains("open")) return;
      if (bottomTranslatorBtn?.contains(event.target) || translatorPopover.contains(event.target)) return;
      closeTranslatorPopover();
    });

    backToTop.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
    finishOrderBtn.onclick = () => openOrderSummary("cart");
    billChip.onclick = () => openOrderSummary("bill");
    clearOrderBtn.onclick = clearOrder;
    confirmOrderBtn.onclick = confirmOrder;
    summaryWaiterBtn.onclick = () => {
      const lang = getAppLang();
      closeOrderSummary();
      showAppModal({ title: translateKey("callWaiter", "Call waiter", lang), text: translateKey("waiterCalled", "Waiter called.", lang), confirmText: translateKey("ok", "OK", lang), hideActions: true });
    };
    summaryPayBtn.onclick = continueToPayment;
    rewardCloseBtn.onclick = closeRewardModal;
    if (rewardXBtn) rewardXBtn.onclick = closeRewardModal;
    rewardRedeemBtn.onclick = () => { closeRewardModal(); openLogin("loyalty"); };
    rewardOverlay.onclick = event => { if (event.target === rewardOverlay) closeRewardModal(); };

    orderSummaryOverlay.onclick = event => {
      if (event.target === orderSummaryOverlay) closeOrderSummary();
    };

    appModalOverlay.onclick = event => {
      if (event.target === appModalOverlay) closeAppModal();
    };

    youtubeModalClose.onclick = closeYoutubeModal;
    youtubeModalOverlay.onclick = event => {
      if (event.target === youtubeModalOverlay) closeYoutubeModal();
    };

    loginBtn.onclick = () => openLogin("welcome");
    loginClose.onclick = closeLogin;
    loginOverlay.onclick = event => { if (event.target === loginOverlay) closeLogin(); };

    window.addEventListener("scroll", updatePopupState);
    setupAudioFollowViewport();
    setupSiteIntro();

    updatePopupState();

    renderWhenLanguageReady().then(() => {
      showScannedRewardFromUrl();
      if (!new URLSearchParams(window.location.search).get("rewardCode") && !sessionStorage.getItem("saborarteLoginSeen") && !getCustomer()) {
        sessionStorage.setItem("saborarteLoginSeen", "1");
        const openFirstVisit = () => setTimeout(() => openLogin("firstVisit"), 650);
        if (document.body.classList.contains("intro-active")) {
          window.addEventListener("saborarte:intro-closed", openFirstVisit, { once: true });
        } else {
          openFirstVisit();
        }
      }
    });

    Promise.allSettled([loadRates(), detectCountryFromConnection()]).then(async () => {
      await renderWhenLanguageReady();
    });

    /* botão flutuante de microfone removido: comandos ficam na barra inferior */
}
