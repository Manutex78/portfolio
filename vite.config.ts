import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base so the build also works from a subfolder (e.g. GitHub Pages)
export default defineConfig({
  base: "./",
  plugins: [react()],
  server: {
    // In dev, send /api calls to the local FastAPI server (uvicorn on :8000),
    // so the front-end uses the same relative URLs as in production.
    proxy: { "/api": "http://localhost:8000" },
  },
});
