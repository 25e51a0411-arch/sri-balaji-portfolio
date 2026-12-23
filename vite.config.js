import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readdirSync } from "node:fs";

// Lists public/ at build time so the app never requests files that are not there.
export default defineConfig({
  plugins: [react()],
  define: { __PUBLIC__: JSON.stringify(readdirSync("public", { recursive: true }).map((f) => "/" + f.replaceAll("\\", "/"))) },
});
