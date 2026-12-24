// E2E for agenticjournaling.com. Run from e2e/: `npm ci && npm run e2e`.
// Serves the built site (`npm run build` in the repo root first) with `next start` on :3123.
// Set PW_CHROMIUM to a Chromium binary when the bundled one is not installed (cloud runs).
import { defineConfig } from "@playwright/test";

const executablePath = process.env.PW_CHROMIUM || undefined;
const PORT = Number(process.env.PORT || 3123);

export default defineConfig({
  testDir: ".",
  testMatch: /.*\.spec\.(ts|mjs)/,
  workers: 1,
  timeout: 60_000,
  use: { baseURL: `http://localhost:${PORT}`, launchOptions: { executablePath } },
  webServer: {
    command: `npm start --prefix .. -- -p ${PORT}`,
    url: `http://localhost:${PORT}/`,
    reuseExistingServer: true,
    timeout: 120_000,
  },
  projects: [
    { name: "phone", use: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } },
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
  ],
});
