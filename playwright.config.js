import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.js",
  use: {
    baseURL: "http://127.0.0.1:4173",
    launchOptions: {
      executablePath: process.env.CHROMIUM_PATH,
      args: ["--enable-unsafe-swiftshader"],
    },
  },
  webServer: {
    command:
      "npm run preview -- --host 127.0.0.1 --port 4173 --strictPort --bypass-lock",
    gracefulShutdown: { signal: "SIGTERM", timeout: 2000 },
    port: 4173,
  },
});
