const DEFAULT_SELECTORS = [
  ".esfera-brand",
  ".official-esfera-logo",
  ".intro-globe",
  ".intro-sphere-hint",
  ".site-intro-overlay",
  ".intro-wave-field",
  ".intro-wave-group",
  ".intro-contact-btn",
  ".bottom-action-btn",
  ".bottom-action-btn.has-reward",
  ".bottom-action-btn.is-active",
  ".bottom-action-btn.playing",
  ".bottom-action-btn.listening",
  ".bottom-action-btn.premium-audio-pulse",
  ".bottom-action-btn.premium-cart-nudge",
  ".bottom-action-btn.premium-bill-confirm",
  ".bottom-action-btn.premium-confirm-send",
  ".bottom-rewards-btn.has-reward",
  ".back-to-top",
  ".language-loading-card",
  ".table-alert-sphere",
  ".legend-sphere",
  ".mini-status-sphere",
  ".admin-sphere-logo",
  ".table-refresh-indicator",
  ".reward-config-card",
  ".reward-overlay .confetti-piece"
];

const WATCHED_ATTR = "data-animation-watch";
const PAUSED_CLASS = "is-performance-paused";
const HIDDEN_CLASS = "animations-page-hidden";

let started = false;
let observer = null;
let mutationObserver = null;
let rescanTimer = null;
let activeSelectors = DEFAULT_SELECTORS;

function queryAnimatedElements(selectors) {
  return Array.from(document.querySelectorAll(selectors.join(",")));
}

function pauseElement(element, paused) {
  element.classList.toggle(PAUSED_CLASS, paused);
}

function shouldPause(entry) {
  if (document.visibilityState !== "visible") return true;
  return !entry.isIntersecting;
}

function observeElement(element) {
  if (!element || element.nodeType !== 1 || element.hasAttribute(WATCHED_ATTR)) return;
  element.setAttribute(WATCHED_ATTR, "1");
  observer.observe(element);
}

function scan(selectors) {
  if (!observer || typeof document === "undefined") return;
  queryAnimatedElements(selectors).forEach(observeElement);
}

function scheduleScan(selectors) {
  window.clearTimeout(rescanTimer);
  rescanTimer = window.setTimeout(() => scan(selectors), 120);
}

function handleVisibilityChange() {
  document.documentElement.classList.toggle(HIDDEN_CLASS, document.visibilityState !== "visible");
  if (document.visibilityState === "visible") {
    document.querySelectorAll(`.${PAUSED_CLASS}`).forEach(element => element.classList.remove(PAUSED_CLASS));
    scan(activeSelectors);
  }
}

export function startAnimationPerformanceGuard(options = {}) {
  if (started || typeof window === "undefined" || typeof document === "undefined") return;
  if (!("IntersectionObserver" in window)) return;

  const selectors = Array.isArray(options.selectors) && options.selectors.length
    ? options.selectors
    : DEFAULT_SELECTORS;
  activeSelectors = selectors;

  started = true;
  observer = new IntersectionObserver(entries => {
    entries.forEach(entry => pauseElement(entry.target, shouldPause(entry)));
  }, {
    root: null,
    rootMargin: options.rootMargin || "180px 0px",
    threshold: 0.01
  });

  scan(selectors);
  mutationObserver = new MutationObserver(() => scheduleScan(selectors));
  mutationObserver.observe(document.body, {
    childList: true,
    subtree: true
  });

  document.addEventListener("visibilitychange", handleVisibilityChange);
  handleVisibilityChange();
}
