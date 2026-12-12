import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base "./" keeps asset and CV links working on any host or sub-path.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
