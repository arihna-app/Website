import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  timeout: 15_000,
  use: {
    baseURL: "http://localhost:4173",
    // Show real scrollbars, because they can make a page wider than its window.
    launchOptions: { ignoreDefaultArgs: ["--hide-scrollbars"] },
  },
  webServer: {
    command: "npm run build && npm run preview",
    url: "http://localhost:4173",
  },
  projects: [
    { name: "phone", use: { viewport: { width: 360, height: 740 } } },
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
  ],
});
