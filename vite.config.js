import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.svg", "apple-touch-icon.png"],
      manifest: {
        name: "JLPT Fluency Academy",
        short_name: "JLPT Academy",
        description: "Vocabulary, kanji, and grammar practice for the JLPT",
        theme_color: "#233b5e",
        background_color: "#f7f3ea",
        display: "standalone",
        orientation: "portrait",
        start_url: "/",
        scope: "/",
        icons: [
          { src: "icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "icon-512-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        // Precache the app shell; runtime-cache the Anthropic API responses is intentionally
        // skipped (POST requests aren't cacheable) — those go through window.storage instead.
        globPatterns: ["**/*.{js,css,html,svg,png,ico}"],
        navigateFallbackDenylist: [/^\/api\//],
        // The bundled N5-N1 vocab/kanji dataset makes the main JS chunk ~4.4MB; raise the
        // default 2MB precache limit so the service worker still caches it for offline use.
        maximumFileSizeToCacheInBytes: 20 * 1024 * 1024,
      },
    }),
  ],
  server: {
    port: 5173,
  },
});
