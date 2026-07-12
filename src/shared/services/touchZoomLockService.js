let zoomLockStarted = false;

export function startTouchZoomLock() {
  if (zoomLockStarted || typeof window === "undefined" || typeof document === "undefined") return;
  zoomLockStarted = true;

  let lastTouchEnd = 0;

  document.addEventListener("touchstart", event => {
    if (event.touches?.length > 1) {
      event.preventDefault();
    }
  }, { passive: false });

  document.addEventListener("touchmove", event => {
    if (event.touches?.length > 1) {
      event.preventDefault();
    }
  }, { passive: false });

  document.addEventListener("touchend", event => {
    const now = Date.now();
    if (now - lastTouchEnd <= 340) {
      event.preventDefault();
    }
    lastTouchEnd = now;
  }, { passive: false });

  document.addEventListener("gesturestart", event => {
    event.preventDefault();
  }, { passive: false });

  document.addEventListener("gesturechange", event => {
    event.preventDefault();
  }, { passive: false });

  document.addEventListener("dblclick", event => {
    const target = event.target;
    if (target?.closest?.("input, textarea, select, [contenteditable='true']")) return;
    event.preventDefault();
  }, { capture: true });
}
