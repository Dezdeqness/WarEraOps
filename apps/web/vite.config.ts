import { fileURLToPath, URL } from "node:url";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import babel from "vite-plugin-babel";

import { rsdHmr } from "./config/rsd-hmr.ts";

const extensions = [
  ".web.tsx",
  ".web.ts",
  ".web.jsx",
  ".web.js",
  ".mjs",
  ".js",
  ".mts",
  ".ts",
  ".jsx",
  ".tsx",
  ".json",
];

export default defineConfig({
  server: {
    port: 5180,
    strictPort: true,
  },
  plugins: [
    react(),
    babel({
      include: [
        /[\\/]src[\\/]/,
        /[\\/]packages[\\/]/,
        /[\\/]node_modules[\\/]react-strict-dom[\\/]/,
      ],
      filter: /\.[cm]?[jt]sx?$/,
      babelConfig: {
        configFile: fileURLToPath(new URL("./babel.config.js", import.meta.url)),
        babelrc: false,
      },
    }),
    rsdHmr(),
  ],
  resolve: {
    extensions,
    dedupe: ["react", "react-dom"],
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  optimizeDeps: {
    rolldownOptions: {
      resolve: { extensions },
    },
  },
});
