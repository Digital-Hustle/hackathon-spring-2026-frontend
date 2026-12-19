import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import svgr from "vite-plugin-svgr";
import tailwindcss from "@tailwindcss/vite";
import { visualizer } from "rollup-plugin-visualizer";

export default defineConfig(({ mode }) => {
  const { API_PROXY_TARGET } = loadEnv(mode, process.cwd(), "API_PROXY_");
  const proxy = {
    "^/api(?:/|$)": {
      target: API_PROXY_TARGET || "http://127.0.0.1:5001",
      changeOrigin: true,
      rewrite: (path = "") => path.replace(/^\/api(?=\/|$)/, "") || "/",
    },
  };

  return {
    plugins: [
      svgr(),
      react(),
      tailwindcss(),
      tsconfigPaths(),
      visualizer({ filename: "stats.html", gzipSize: true, brotliSize: true }),
    ],
    resolve: {
      alias: [{ find: "@", replacement: "/src" }],
    },
    server: { port: 3000, host: "localhost", proxy },
    preview: { host: "localhost", proxy },
  };
});
