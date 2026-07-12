import { test, expect } from "@playwright/test";
import { getAdminCountries } from "../../src/admin/services/adminLocaleService.js";
import {
  expectCleanText,
  expectNoHorizontalOverflow,
  openAdminWithCountry,
  waitForAppQuiet
} from "./helpers.mjs";

const sampleCountries = ["BR", "US", "DE", "CN", "JP", "AR", "FR"];
const allCountries = getAdminCountries().map(country => country.code);
const selectedCountries = process.env.E2E_ALL_COUNTRIES === "1"
  ? allCountries
  : allCountries.filter(code => sampleCountries.includes(code));

const roles = [
  {
    name: "admin",
    login: process.env.E2E_ADMIN_LOGIN || "",
    password: process.env.E2E_ADMIN_PASSWORD || ""
  },
  {
    name: "waiter",
    login: process.env.E2E_WAITER_LOGIN || "",
    password: process.env.E2E_WAITER_PASSWORD || ""
  }
];

async function loginBackoffice(page, role, countryCode) {
  await openAdminWithCountry(page, countryCode);
  await waitForAppQuiet(page);

  await expect(page.locator(".admin-auth-screen")).toBeVisible();
  await page.locator('input[autocomplete="username"]').first().fill(role.login);
  await page.locator('input[autocomplete="current-password"]').first().fill(role.password);
  await page.locator("form").first().locator('button[type="submit"], .auth-primary-btn').first().click();

  await expect(page.locator(".backoffice-home, .backoffice-home-header, .backoffice-module-grid").first()).toBeVisible();
}

test.describe("auditoria autenticada por papel e pais", () => {
  for (const role of roles) {
    test.describe(role.name, () => {
      test.skip(!role.login || !role.password, `Defina E2E_${role.name.toUpperCase()}_LOGIN e E2E_${role.name.toUpperCase()}_PASSWORD para testar ${role.name}.`);

      for (const countryCode of selectedCountries) {
        test(`${role.name} logado sem residuos visuais - ${countryCode}`, async ({ page }, testInfo) => {
          await loginBackoffice(page, role, countryCode);
          await expectCleanText(page, `${role.name} autenticado ${countryCode} ${testInfo.project.name}`);
          await expectNoHorizontalOverflow(page, `${role.name} autenticado ${countryCode} ${testInfo.project.name}`);

          if (role.name === "waiter") {
            await expect(page.locator(".backoffice-module-card").first()).toBeVisible();
            const adminOnlyCards = page.locator(".backoffice-module-card", {
              hasText: /clientes|cardapio|cardápio|premios|prêmios|relatorios|relatórios/i
            });
            await expect(adminOnlyCards).toHaveCount(0);
          }
        });
      }
    });
  }
});
