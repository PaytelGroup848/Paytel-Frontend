import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    hmr: true,
    host: true,
    port: 5173,
    watch: { usePolling: true, interval: 100 },
  },
  build: {
    modulePreload: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            // Core
            if (
              id.includes("react-dom") ||
              id.includes("react/") ||
              id.includes("react/index")
            ) {
              return "vendor-react";
            }
            if (
              id.includes("react-router-dom") ||
              id.includes("react-router")
            ) {
              return "vendor-router";
            }
            if (id.includes("lucide-react")) return "vendor-icons";

            // Utilities
            if (id.includes("axios")) return "vendor-axios";
            if (
              id.includes("react-helmet-async") ||
              id.includes("react-helmet")
            )
              return "vendor-helmet";
            if (id.includes("react-hot-toast")) return "vendor-toast";
            if (id.includes("clsx") || id.includes("tailwind-merge"))
              return "vendor-css-utils";
            if (id.includes("zustand")) return "vendor-zustand";
            if (id.includes("@tanstack/react-query")) return "vendor-query";

            // Heavy Libraries
            if (id.includes("recharts")) return "vendor-charts";
            if (
              id.includes("@react-pdf") ||
              id.includes("jspdf") ||
              id.includes("html2pdf") ||
              id.includes("docx")
            ) {
              return "vendor-pdf";
            }
            if (
              id.includes("socket.io-client") ||
              id.includes("engine.io-client")
            )
              return "vendor-socket";
            if (id.includes("@studio-freight/lenis"))
              return "vendor-smooth-scroll";

            // Other
            if (id.includes("react-international-phone")) return "vendor-phone";
            if (id.includes("to-words")) return "vendor-to-words";

            // Fallback (Agar kuch bacha)
            return "vendor-misc";
          }
        },
      },
      onwarn(warning, warn) {
        if (warning.message?.includes("disallowed-content-in-noscript-in-head"))
          return;
        if (warning.message?.includes("parse5")) return;
        warn(warning);
      },
    },
  },
  logLevel: "warn",
  clearScreen: false,
});
