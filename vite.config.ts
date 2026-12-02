import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom"],
          state: ["@reduxjs/toolkit", "react-redux"],
          graphql: ["@apollo/client", "graphql"],
        },
      },
    },
  },
});
