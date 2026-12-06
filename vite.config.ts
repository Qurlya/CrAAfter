import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import path from "node:path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        loadPaths: [path.resolve(__dirname, "./src/app/styles")],
        additionalData: (source: string, filename: string) => {
          if (filename.endsWith("_consts.scss") || filename.endsWith("index.scss")) {
            return source;
          }
          return `@use "consts" as *;\n${source}`;
        },
      },
    },
  },
})
