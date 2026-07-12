import { test, expect } from "@playwright/test";
import { getAdminCountries } from "../../src/admin/services/adminLocaleService.js";

test.describe("contratos de API essenciais", () => {
  test("health, restaurante, câmbio, mesas e cardápio respondem com dados válidos", async ({ request }) => {
    const health = await request.get("/api/health");
    await expect(health).toBeOK();
    expect(await health.json()).toMatchObject({ ok: true });

    const restaurant = await request.get("/api/restaurant");
    await expect(restaurant).toBeOK();
    const restaurantJson = await restaurant.json();
    expect(restaurantJson).toHaveProperty("currency");

    const rates = await request.get("/api/exchange-rates");
    await expect(rates).toBeOK();
    const ratesJson = await rates.json();
    expect(ratesJson.rates || ratesJson).toBeTruthy();

    const tables = await request.get("/api/tables");
    await expect(tables).toBeOK();
    expect(Array.isArray(await tables.json())).toBeTruthy();

    const menu = await request.get("/api/menu");
    await expect(menu).toBeOK();
    const menuJson = await menu.json();
    expect(menuJson.items || menuJson.categories || menuJson).toBeTruthy();
  });

  test("todas as moedas de países selecionáveis são formatáveis pelo Intl", async () => {
    const countries = getAdminCountries();
    expect(countries.length).toBeGreaterThan(100);
    for (const country of countries) {
      expect(() => new Intl.NumberFormat(country.locale || "en-US", {
        style: "currency",
        currency: country.currency
      }).format(123.45), `${country.code} ${country.currency}`).not.toThrow();
    }
  });
});
