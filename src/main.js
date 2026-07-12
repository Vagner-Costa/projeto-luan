import { createApp } from "vue";
import App from "./App.vue";
import "./styles.css";
import { startScreenWakeProtection } from "./shared/services/screenWakeService.js";
import { startTouchZoomLock } from "./shared/services/touchZoomLockService.js";
import { startAnimationPerformanceGuard } from "./shared/services/animationPerformanceService.js";
import { warmRouteOnIdle } from "./shared/services/routeWarmupService.js";
import { startOrientationLock } from "./shared/services/orientationLockService.js";

function isComputerClientAccess() {
  const ua = navigator.userAgent || "";
  const platform = navigator.platform || "";
  const hasTouch = navigator.maxTouchPoints > 1 || window.matchMedia?.("(pointer: coarse)")?.matches;
  const isIpadLike = /iPad/i.test(ua) || (platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isMobileOrTablet = /Android|iPhone|iPod|iPad/i.test(ua) || isIpadLike || hasTouch;
  const isDesktopOs = /Windows NT|Macintosh|Mac OS X|X11|Linux x86_64|CrOS/i.test(ua) &&
    !/Android|iPhone|iPod|iPad/i.test(ua) &&
    !isIpadLike;
  const isFineDesktop = window.matchMedia?.("(min-width: 1024px) and (hover: hover) and (pointer: fine)")?.matches &&
    !isMobileOrTablet;

  return Boolean(isDesktopOs || isFineDesktop);
}

if (isComputerClientAccess()) {
  window.location.replace(new URL("/admin.html", window.location.href).href);
} else {
  startTouchZoomLock();
  startOrientationLock();
  startScreenWakeProtection({ idleMs: 120000 });
  startAnimationPerformanceGuard();
  warmRouteOnIdle("/admin.html");
  document.documentElement.classList.add("client-app-booting");
  createApp(App).mount("#app");
}
