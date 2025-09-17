import { defineConfig } from "@solidjs/start/config";
import alchemy from "alchemy/cloudflare/solidstart/plugin";

export default defineConfig({
  server: {
    preset: "cloudflare_module",
    cloudflare: {
      nodeCompat: true,
    },
    compatibilityDate: "2024-09-19",
  },
  vite: {
    plugins: [alchemy()],
    build: {
      rollupOptions: {
        external: ["cloudflare:workers"],
      },
    },
  },
});
