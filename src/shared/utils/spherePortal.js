const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function motionIsReduced() {
  return typeof window !== "undefined"
    && typeof window.matchMedia === "function"
    && window.matchMedia(reducedMotionQuery).matches;
}

function getPortalSource(trigger) {
  return trigger?.querySelector?.(".table-alert-sphere, .bottom-action-icon, .intro-globe")
    || trigger
    || null;
}

function readSourceRect(trigger) {
  const source = getPortalSource(trigger);
  const rect = source?.getBoundingClientRect?.();
  if (!rect || !rect.width || !rect.height) {
    return {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      size: Math.min(window.innerWidth, window.innerHeight) * 0.16
    };
  }
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
    size: Math.max(rect.width, rect.height)
  };
}

function runCallback(callback) {
  if (typeof callback !== "function") return;
  try {
    callback();
  } catch (error) {
    window.setTimeout(() => { throw error; }, 0);
  }
}

export function runSpherePortal(trigger, options = {}) {
  const {
    variant = "gold",
    duration = 1650,
    midpoint = 900,
    minSize = 28,
    onMidpoint,
    onComplete
  } = options;

  if (typeof window === "undefined" || typeof document === "undefined" || motionIsReduced()) {
    runCallback(onMidpoint);
    runCallback(onComplete);
    return Promise.resolve();
  }

  const { x, y, size } = readSourceRect(trigger);
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  const overlay = document.createElement("div");
  overlay.className = `esfera-portal-overlay portal-${variant}`;
  overlay.setAttribute("aria-hidden", "true");
  overlay.style.setProperty("--portal-x", `${centerX}px`);
  overlay.style.setProperty("--portal-y", `${centerY}px`);
  overlay.style.setProperty("--portal-start-x", `${x}px`);
  overlay.style.setProperty("--portal-start-y", `${y}px`);
  overlay.style.setProperty("--portal-dx", `${x - centerX}px`);
  overlay.style.setProperty("--portal-dy", `${y - centerY}px`);
  overlay.style.setProperty("--portal-size", `${Math.max(size, minSize)}px`);
  overlay.innerHTML = `
    <span class="esfera-portal-depth"></span>
    <span class="esfera-portal-core">
      <i class="portal-ring portal-ring-outer"></i>
      <i class="portal-ring portal-ring-inner"></i>
      <i class="portal-orbit portal-orbit-horizontal"></i>
      <i class="portal-orbit portal-orbit-vertical"></i>
      <b></b><b></b><b></b>
    </span>
  `;

  document.body.appendChild(overlay);
  document.documentElement.classList.add("esfera-portal-running");
  document.body.classList.add("esfera-portal-running");

  return new Promise(resolve => {
    window.setTimeout(() => runCallback(onMidpoint), midpoint);
    window.setTimeout(() => {
      runCallback(onComplete);
      overlay.remove();
      document.documentElement.classList.remove("esfera-portal-running");
      document.body.classList.remove("esfera-portal-running");
      resolve();
    }, duration);
  });
}
