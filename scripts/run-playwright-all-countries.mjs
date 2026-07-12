import { spawnSync } from "node:child_process";

process.env.E2E_ALL_COUNTRIES = "1";

const args = [
  "exec",
  "playwright",
  "test",
  "tests/e2e/country-matrix.spec.js",
  "tests/e2e/authenticated-roles.spec.js",
  "--workers=1"
];

const result = spawnSync("pnpm", args, {
  stdio: "inherit",
  shell: process.platform === "win32",
  env: process.env
});

process.exit(result.status ?? 1);
