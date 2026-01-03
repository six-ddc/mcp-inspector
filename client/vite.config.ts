import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

// Base path for deployment (can be overridden via VITE_BASE_PATH env var)
const basePath = process.env.VITE_BASE_PATH || "/";

// https://vitejs.dev/config/
export default defineConfig({
  base: basePath,
  plugins: [react()],
  server: {
    host: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    minify: false,
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
  },
});
