import { test, expect } from "@playwright/test";
import { getAdminCountries } from "../../src/admin/services/adminLocaleService.js";
import {
  expectCleanText,
  expectNoHorizontalOverflow,
  isDesktopProject,
  openAdminWithCountry,
  openClientWithCountry,
  waitForAppQuiet
} from "./helpers.mjs";

const sampleCountries = ["BR", "US", "DE", "CN", "JP", "AR", "FR"];
const allCountries = getAdminCountries().map(country => country.code);
const selectedCountries = process.env.E2E_ALL_COUNTRIES === "1"
  ? allCountries
  : allCountries.filter(code => sampleCountries.includes(code));

test.describe("matriz país por país: idioma, moeda e texto visível", () => {
  for (const countryCode of selectedCountries) {
    test(`cliente/admin/garçom sem resíduos visuais - ${countryCode}`, async ({ page }, testInfo) => {
      const roleScreens = isDesktopProject(testInfo.project.name)
        ? ["admin", "waiter"]
        : ["client", "admin", "waiter"];

      for (const role of roleScreens) {
        if (role === "client") {
          await openClientWithCountry(page, countryCode);
          await waitForAppQuiet(page);
          await expect(page.locator("#siteIntroOverlay")).toBeVisible();
          await expect(page.locator("#introStartBtn")).toBeVisible();
          await expectCleanText(page, `cliente ${countryCode} ${testInfo.project.name}`);
          await expectNoHorizontalOverflow(page, `cliente ${countryCode} ${testInfo.project.name}`);
          continue;
        }

        await openAdminWithCountry(page, countryCode);
        await waitForAppQuiet(page);
        await expect(page.locator(".admin-auth-screen")).toBeVisible();
        await expectCleanText(page, `${role} auth ${countryCode} ${testInfo.project.name}`);
        await expectNoHorizontalOverflow(page, `${role} auth ${countryCode} ${testInfo.project.name}`);
      }
    });
  }
});
