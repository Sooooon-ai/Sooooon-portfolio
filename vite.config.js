import { defineConfig } from "vite";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { sites } from "./build/sites-vite-plugin.ts";

const __dirname = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  plugins: [react(), sites()],
  server: { host: "127.0.0.1", port: 5173 },
  build: {
    // The hosting runtime serves the browser bundle from dist/client and
    // keeps the request handler in dist/server.
    outDir: "dist/client",
    rollupOptions: {
      input: { main: resolve(__dirname, "index.html"), "virtual-try-on": resolve(__dirname, "try-on.html") },
    },
  },
});
