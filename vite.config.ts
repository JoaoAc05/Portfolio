import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";
import { resolve } from "node:path";

const root = fileURLToPath(new URL("./client/", import.meta.url));
const segments = (process.env.BASE_PATH || "/").split("/").filter(Boolean);
const base = segments.length ? "/" + segments.join("/") + "/" : "/";

export default defineConfig({
  root,
  base,
  plugins: [react()],
  resolve: { alias: { "@": resolve(root, "src") } },
  build: { outDir: resolve(root, "../dist"), emptyOutDir: true },
  server: { host: true, port: 3000 },
  preview: { host: true, port: 4173 },
});
