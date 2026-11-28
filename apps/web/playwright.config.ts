import { defineConfig } from "@playwright/test";

const viewports = [
  { name: "laptop-sm", width: 1366, height: 768 },
  { name: "laptop-lg", width: 1536, height: 864 },
  { name: "desktop", width: 1920, height: 1080 },
  { name: "wide", width: 2560, height: 1440 },
] as const;

const locales = ["ar", "en"] as const;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
  },
  projects: viewports.flatMap(({ name, width, height }) =>
    locales.map((locale) => ({
      name: `${name}-${locale}`,
      use: { viewport: { width, height }, locale },
      metadata: { locale },
    })),
  ),
  webServer: {
    command: "node node_modules/next/dist/bin/next start",
    url: "http://localhost:3000",
    env: { PORTAL_ENABLE_MOCK_API: "true" },
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
