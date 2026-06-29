import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
// `base` is "/" for local dev/build and is overridden in CI (GitHub Pages)
// via the VITE_BASE env var, e.g. "/home-depot-design-system/".
export default defineConfig({
  base: process.env.VITE_BASE ?? "/",
  plugins: [react()],
});
