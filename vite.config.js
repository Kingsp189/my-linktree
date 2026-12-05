import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// Configure Vite's React support and the browser-like Vitest environment.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.js"],
  },
});
