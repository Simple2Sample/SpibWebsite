import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.E2E_PORT ?? 3100);
const BASE_URL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [["list"]],
  use: {
    baseURL: BASE_URL,
    trace: "on-first-retry",
    // Deterministic rendering for screenshot comparisons:
    // - fixed viewport so screenshots have a stable size
    // - light color scheme so OS dark mode doesn't change the render
    // - reduced motion so CSS animations/transitions don't cause flaky diffs
    viewport: { width: 1280, height: 1024 },
    colorScheme: "light",
    reducedMotion: "reduce",
  },
  // Allow a tiny amount of pixel difference (anti-aliasing noise etc.)
  // before a screenshot comparison fails.
  expect: {
    toHaveScreenshot: { maxDiffPixelRatio: 0.01 },
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    // Next.js 16 refuses to run a second `next dev` in the same project
    // directory (build-directory lockfile), so the e2e server is started
    // separately with `npm run dev:e2e`. `reuseExistingServer` lets
    // Playwright attach to that already-running server.
    command: `npx next dev --port ${PORT}`,
    url: BASE_URL,
    reuseExistingServer: true,
    timeout: 120_000,
  },
});