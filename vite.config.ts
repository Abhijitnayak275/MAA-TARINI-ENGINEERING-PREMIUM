import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],

  // Localhost uses /, GitHub Pages uses the repository path.
  base: command === "build" ? "/MAA-TARINI-PREMIUM/" : "/",
}));