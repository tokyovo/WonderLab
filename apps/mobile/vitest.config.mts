import { defineConfig } from "vitest/config";

// Tests cover the pure modules only (api, storage, state, config); none of
// them import React Native, so plain Node runs them.
export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
