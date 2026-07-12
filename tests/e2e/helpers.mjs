import { expect } from "@playwright/test";

export const mojibakePattern = /(?:Ã[\u00A0-\u00BF]|Â[\u00A0-\u00BF]|�|â(?:€|€™|€œ|€|€¹|€º|‰|‚¬)|Ð[\u0080-\u00BF]|Ñ[\u0080-\u00BF]|ä¸|å›|æ—|ëŒ|í•|Ø§Ù|Ùƒ|ã‚|ãƒ)/;
export const glyphResiduePattern = /(^|\s)(?:a€|â€¹|â€º|&times;|×\s*$)(\s|$)/i;
export const preparingLanguagePattern = /preparing\s+language|preparando\s+idioma|carregando\s+idioma/i;

export async function visibleText(page) {
  return page.locator("body").innerText({ timeout: 10_000 });
}

export async function expectCleanText(page, context = "page") {
  const text = await visibleText(page);
  expect(text, `${context}: texto de carregamento de idioma não pode aparecer`).not.toMatch(preparingLanguagePattern);
  expect(text, `${context}: texto não pode conter mojibake`).not.toMatch(mojibakePattern);
  expect(text, `${context}: texto não pode conter resíduo de ícone/carrossel`).not.toMatch(glyphResiduePattern);
}

export async function expectCssCloseButton(page, selector, context = "close button") {
  const button = page.locator(selector).first();
  await expect(button, `${context} precisa existir`).toBeVisible();
  const hasPseudoX = await button.evaluate(element => {
    const before = window.getComputedStyle(element, "::before");
    const after = window.getComputedStyle(element, "::after");
    return before.content !== "none" && after.content !== "none";
  });
  expect(hasPseudoX, `${context} precisa desenhar o X por CSS, sem texto estranho`).toBeTruthy();
  const text = (await button.innerText().catch(() => "")).trim();
  expect(text, `${context} não deve depender de caractere textual`).toBe("");
}

export async function openClientWithCountry(page, countryCode) {
  await page.addInitScript(code => {
    sessionStorage.setItem("saborarteSelectedCountry", code);
    sessionStorage.setItem("saborarteForceEnglishLanguage", "0");
    sessionStorage.removeItem("saborarteIntroSeen");
  }, countryCode);
  await page.goto("/", { waitUntil: "domcontentloaded" });
}

export async function openAdminWithCountry(page, countryCode) {
  await page.addInitScript(code => {
    sessionStorage.setItem("esfera_admin_country", code);
    sessionStorage.removeItem("esfera-admin-auth-mode");
  }, countryCode);
  await page.goto("/admin.html", { waitUntil: "domcontentloaded" });
}

export async function waitForAppQuiet(page) {
  await page.waitForLoadState("domcontentloaded");
  await page.waitForTimeout(250);
}

export async function expectNoHorizontalOverflow(page, context = "page") {
  const overflow = await page.evaluate(() => {
    const doc = document.documentElement;
    return Math.max(0, doc.scrollWidth - doc.clientWidth);
  });
  expect(overflow, `${context}: não deve ter vazamento horizontal`).toBeLessThanOrEqual(2);
}

export function isDesktopProject(projectName) {
  return String(projectName || "").includes("desktop");
}
