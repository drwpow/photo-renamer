import { defineConfig } from "vite";

// https://vitejs.dev/config
export default defineConfig({
  esbuild: {
    platform: "node",
  },
  build: {
    rollupOptions: {
      output: {
        format: "es",
        esModule: true,
      },
    },
  },
});
