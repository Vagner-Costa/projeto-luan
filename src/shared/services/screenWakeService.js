const DEFAULT_IDLE_MS = 120000;
const activityEvents = ["pointerdown", "pointermove", "touchstart", "touchmove", "keydown", "scroll"];

let wakeLock = null;
let idleTimer = null;
let started = false;
let idleMs = DEFAULT_IDLE_MS;

function isSupported() {
  return typeof navigator !== "undefined" && "wakeLock" in navigator;
}

async function requestWakeLock() {
  if (!isSupported() || wakeLock || document.visibilityState !== "visible") return;

  try {
    wakeLock = await navigator.wakeLock.request("screen");
    wakeLock.addEventListener("release", () => {
      wakeLock = null;
    });
  } catch {
    wakeLock = null;
  }
}

async function releaseWakeLock() {
  if (!wakeLock) return;

  try {
    await wakeLock.release();
  } catch {
    wakeLock = null;
  }
}

function resetIdleTimer() {
  window.clearTimeout(idleTimer);
  idleTimer = window.setTimeout(() => {
    releaseWakeLock();
  }, idleMs);
}

function registerActivity() {
  requestWakeLock();
  resetIdleTimer();
}

function handleVisibilityChange() {
  if (document.visibilityState === "visible") {
    registerActivity();
  } else {
    releaseWakeLock();
  }
}

export function startScreenWakeProtection(options = {}) {
  if (typeof window === "undefined" || started) return;

  idleMs = Number(options.idleMs) > 0 ? Number(options.idleMs) : DEFAULT_IDLE_MS;
  started = true;

  activityEvents.forEach(eventName => {
    window.addEventListener(eventName, registerActivity, { passive: true });
  });
  document.addEventListener("visibilitychange", handleVisibilityChange);

  registerActivity();
}

