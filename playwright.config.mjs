import { defineConfig, devices } from "@playwright/test";

const baseURL = process.env.E2E_BASE_URL || "http://127.0.0.1:4173";

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 75_000,
  expect: { timeout: 8_000 },
  fullyParallel: false,
  retries: process.env.CI ? 1 : 0,
  reporter: [
    ["list"],
    ["html", { outputFolder: "reports/playwright-html", open: "never" }],
    ["json", { outputFile: "reports/playwright-report.json" }]
  ],
  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "off",
    navigationTimeout: 30_000
  },
  webServer: {
    command: "pnpm run build && node server.js",
    url: baseURL,
    reuseExistingServer: true,
    timeout: 120_000
  },
  projects: [
    {
      name: "mobile-client",
      use: {
        ...devices["Pixel 7"],
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
        launchOptions: { args: ["--disable-gpu"] }
      }
    },
    {
      name: "tablet-client",
      use: {
        ...devices["iPad Pro 11"],
        viewport: { width: 834, height: 1194 },
        isMobile: true,
        hasTouch: true,
        launchOptions: { args: ["--disable-gpu"] }
      }
    },
    {
      name: "desktop-backoffice",
      use: {
        viewport: { width: 1366, height: 768 },
        isMobile: false,
        hasTouch: false,
        launchOptions: { args: ["--disable-gpu"] }
      }
    }
  ]
});
