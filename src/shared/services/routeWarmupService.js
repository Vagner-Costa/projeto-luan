const warmedRoutes = new Set();
const warmedAssets = new Set();

function warmAsset(href, as = "") {
  if (!href || warmedAssets.has(href) || typeof document === "undefined") return;
  warmedAssets.add(href);

  const link = document.createElement("link");
  link.rel = as === "style" ? "preload" : "modulepreload";
  link.href = href;
  if (as) link.as = as;
  link.crossOrigin = "";
  document.head.appendChild(link);

  fetch(href, {
    cache: "force-cache",
    credentials: "same-origin",
    priority: "low"
  }).catch(() => {});
}

function warmRouteAssetsFromHtml(html, routeHref) {
  const base = new URL(routeHref);
  const assetMatches = html.matchAll(/(?:src|href)=["']([^"']+\.(?:js|css))["']/g);
  for (const match of assetMatches) {
    const assetHref = new URL(match[1], base).href;
    warmAsset(assetHref, assetHref.endsWith(".css") ? "style" : "script");
  }
}

export function warmRoute(path) {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const href = new URL(path, window.location.origin).href;
  if (warmedRoutes.has(href)) return;
  warmedRoutes.add(href);

  const link = document.createElement("link");
  link.rel = "prefetch";
  link.href = href;
  link.as = "document";
  document.head.appendChild(link);

  fetch(href, {
    cache: "force-cache",
    credentials: "same-origin",
    priority: "low"
  })
    .then(response => response.ok ? response.text() : "")
    .then(html => {
      if (html) warmRouteAssetsFromHtml(html, href);
    })
    .catch(() => {});
}

export function warmRouteOnIdle(path) {
  if (typeof window === "undefined") return;
  const run = () => warmRoute(path);
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(run, { timeout: 1800 });
    return;
  }
  window.setTimeout(run, 900);
}
