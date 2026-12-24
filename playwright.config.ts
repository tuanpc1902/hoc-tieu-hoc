import { defineConfig, devices } from "@playwright/test";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// The config is loaded again in every worker: keep the first folder.
const dir = (process.env.HOC_TIEU_HOC_E2E_DIR ??= mkdtempSync(join(tmpdir(), "learn-e2e-")));
process.env.DATABASE_URL = `file:${join(dir, "e2e.db")}`;

const PORT = 3100;

export default defineConfig({
  testDir: "e2e",
  globalTeardown: "./e2e/teardown.ts",
  // One server and one SQLite file: run the flows one after another.
  workers: 1,
  forbidOnly: !!process.env.CI,
  timeout: 90_000,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: { baseURL: `http://localhost:${PORT}`, locale: "vi-VN", trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `npm run db:deploy && npm run build && npm start -- --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    timeout: 300_000,
    env: {
      DATABASE_URL: process.env.DATABASE_URL,
      // Signs sessions of the throwaway database only.
      AUTH_SECRET: "e2e-only-secret-not-used-anywhere-else",
      AUTH_TRUST_HOST: "true",
      NEXT_TELEMETRY_DISABLED: "1",
    },
  },
});
