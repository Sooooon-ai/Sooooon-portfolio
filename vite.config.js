import { defineConfig } from "vite";
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { sites } from "./build/sites-vite-plugin";

export default defineConfig({
  plugins: [react(), sites()],
  server: { host: "127.0.0.1", port: 5173 },
  build: {
    rollupOptions: {
      input: { main: resolve(__dirname, "index.html"), "virtual-try-on": resolve(__dirname, "try-on.html") },
    },
  },
});
