import { test, expect } from "@playwright/test";
import {
  expectCleanText,
  expectCssCloseButton,
  expectNoHorizontalOverflow,
  isDesktopProject,
  openAdminWithCountry,
  openClientWithCountry,
  waitForAppQuiet
} from "./helpers.mjs";

test.describe("smoke visual e navegação", () => {
  test("cliente abre intro limpa em celular/tablet e desktop não acessa cardápio", async ({ page }, testInfo) => {
    await openClientWithCountry(page, "BR");
    await waitForAppQuiet(page);

    if (isDesktopProject(testInfo.project.name)) {
      await expect(page).toHaveURL(/admin\.html/);
      await expectCleanText(page, "desktop redirecionado ao backoffice");
      return;
    }

    await expect(page.locator("#siteIntroOverlay")).toBeVisible();
    await expect(page.locator("#introStartBtn")).toBeVisible();
    await expectCleanText(page, "intro cliente");
    await expectNoHorizontalOverflow(page, "intro cliente");
  });

  test("login do backoffice tem botão fechar CSS e textos limpos", async ({ page }) => {
    await openAdminWithCountry(page, "BR");
    await waitForAppQuiet(page);
    await expect(page.locator(".admin-auth-screen")).toBeVisible();
    await expectCssCloseButton(page, ".admin-auth-close", "fechar login backoffice");
    await expectCleanText(page, "login backoffice");
    await expectNoHorizontalOverflow(page, "login backoffice");
  });

  test("login do cliente mantém botão fechar CSS ao abrir pelo perfil", async ({ page }, testInfo) => {
    test.skip(isDesktopProject(testInfo.project.name), "desktop não acessa o cardápio do cliente");
    await openClientWithCountry(page, "BR");
    await page.locator("#introStartBtn").click({ force: true });
    await page.locator("#introSkipBtn").click({ timeout: 10_000 }).catch(() => {});
    await page.locator("#loginBtn").click({ timeout: 10_000, force: true });
    await expect(page.locator("#loginOverlay.open, #loginOverlay")).toBeVisible();
    await expectCssCloseButton(page, "#loginClose", "fechar login cliente");
    await expectCleanText(page, "login cliente");
  });
});
