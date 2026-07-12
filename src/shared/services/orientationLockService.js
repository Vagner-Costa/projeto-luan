import { orientationLockTranslations } from "../../data/translations/orientationLock.js";

const OVERLAY_ID = "esfera-orientation-lock";
const LANGUAGE_KEYS = [
  "esfera_admin_country",
  "saborarteSelectedCountry",
  "esfera.currentLanguage",
  "esfera.language",
  "saborarte.language",
  "saborarteLanguage",
  "selectedLanguage",
  "currentLanguage",
  "language"
];
const COUNTRY_LANGUAGE = {
  AR: "es",
  AT: "de",
  AU: "en",
  BR: "pt",
  CA: "en",
  CH: "de",
  CL: "es",
  CN: "zh",
  CO: "es",
  DE: "de",
  EG: "ar",
  ES: "es",
  FR: "fr",
  GB: "en",
  IT: "it",
  JP: "ja",
  KR: "ko",
  MX: "es",
  NL: "nl",
  PE: "es",
  PL: "pl",
  PT: "pt",
  RU: "ru",
  SA: "ar",
  SE: "sv",
  TR: "tr",
  US: "en"
};

function normalizeLanguage(value) {
  const rawValue = String(value || "");
  const countryLanguage = COUNTRY_LANGUAGE[rawValue.toUpperCase()];
  const language = (countryLanguage || rawValue).toLowerCase().split("-")[0];
  return orientationLockTranslations[language] ? language : "pt";
}

function readStoredLanguage() {
  for (const key of LANGUAGE_KEYS) {
    const value = localStorage.getItem(key) || sessionStorage.getItem(key);
    if (value) return value;
  }

  try {
    const session =
      JSON.parse(sessionStorage.getItem("esfera_admin_session") || "null") ||
      JSON.parse(localStorage.getItem("esfera_admin_session") || "null");
    return session?.user?.language || session?.language || session?.restaurant?.language;
  } catch {
    return "";
  }
}

function getCurrentLanguage() {
  return normalizeLanguage(
    readStoredLanguage() || document.documentElement.lang || navigator.language
  );
}

function translate(key) {
  const language = getCurrentLanguage();
  return (
    orientationLockTranslations[language]?.[key] ||
    orientationLockTranslations.pt[key] ||
    ""
  );
}

function isTouchDevice() {
  return Boolean(
    navigator.maxTouchPoints > 0 ||
      window.matchMedia?.("(pointer: coarse)")?.matches ||
      /Android|iPhone|iPod|iPad/i.test(navigator.userAgent || "")
  );
}

function isLandscape() {
  if (screen.orientation?.type) return screen.orientation.type.includes("landscape");
  return window.innerWidth > window.innerHeight;
}

function syncViewportSize() {
  const viewport = window.visualViewport;
  const width = Math.round(viewport?.width || window.innerWidth || document.documentElement.clientWidth || 0);
  const height = Math.round(viewport?.height || window.innerHeight || document.documentElement.clientHeight || 0);
  if (width > 0) document.documentElement.style.setProperty("--esfera-vw", `${width}px`);
  if (height > 0) document.documentElement.style.setProperty("--esfera-vh", `${height}px`);
}

function updateOverlayText(overlay) {
  overlay.setAttribute("aria-label", translate("title"));
  const title = overlay.querySelector("[data-orientation-title]");
  const text = overlay.querySelector("[data-orientation-text]");
  if (title) title.textContent = translate("title");
  if (text) text.textContent = translate("text");
}

function createOverlay() {
  const existing = document.getElementById(OVERLAY_ID);
  if (existing) {
    updateOverlayText(existing);
    return existing;
  }

  const overlay = document.createElement("div");
  overlay.id = OVERLAY_ID;
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-live", "polite");
  overlay.innerHTML = `
    <div class="orientation-lock-card">
      <div class="orientation-lock-phone" aria-hidden="true"></div>
      <strong data-orientation-title></strong>
      <span data-orientation-text></span>
    </div>
  `;
  updateOverlayText(overlay);
  document.body.appendChild(overlay);
  return overlay;
}

async function tryNativePortraitLock() {
  try {
    if (!screen.orientation?.lock) return;
    await screen.orientation.lock("portrait");
  } catch {
    // Browsers, especially iOS Safari, often block orientation lock on web pages.
  }
}

export function startOrientationLock() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  let wasBlocked = false;
  let restoreTimer = null;

  const dispatchRestored = () => {
    window.dispatchEvent(new CustomEvent("esfera:orientation-restored"));
  };

  const scheduleRestored = () => {
    window.clearTimeout(restoreTimer);
    window.requestAnimationFrame(() => {
      syncViewportSize();
      window.requestAnimationFrame(() => {
        syncViewportSize();
        restoreTimer = window.setTimeout(dispatchRestored, 180);
      });
    });
  };

  const update = () => {
    syncViewportSize();
    const shouldBlock = isTouchDevice() && isLandscape();
    if (shouldBlock) createOverlay();
    document.documentElement.classList.toggle("orientation-blocked", shouldBlock);
    document.body.classList.toggle("orientation-blocked", shouldBlock);
    if (wasBlocked && !shouldBlock) {
      scheduleRestored();
    }
    wasBlocked = shouldBlock;
  };

  tryNativePortraitLock();
  update();

  window.addEventListener("resize", update, { passive: true });
  window.visualViewport?.addEventListener?.("resize", update, { passive: true });
  window.visualViewport?.addEventListener?.("scroll", syncViewportSize, { passive: true });
  window.addEventListener(
    "orientationchange",
    () => {
      tryNativePortraitLock();
      window.setTimeout(update, 120);
    },
    { passive: true }
  );
  screen.orientation?.addEventListener?.("change", update);
  window.addEventListener("storage", update);
}
