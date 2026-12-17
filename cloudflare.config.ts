import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "sakeumi-restaurante",
    compatibilityDate: "2026-12-17",
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "none",
    },
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
  },
});
