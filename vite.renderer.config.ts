import preact from "@preact/preset-vite";
import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";
import { defineConfig } from "vite";

// https://vitejs.dev/config
export default defineConfig({
  plugins: [
    preact({
      reactAliasesEnabled: true,
    }),
    vanillaExtractPlugin(),
  ],
  build: {
    rollupOptions: {
      output: {
        format: "es",
        esModule: true,
      },
    },
  },
});
