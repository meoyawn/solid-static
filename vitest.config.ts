import solid from "@solidjs/vite-plugin"
import { defineConfig } from "vitest/config"
import { renderJsx } from "./src/render-jsx.ts"

export default defineConfig({
  plugins: [renderJsx(), solid({ ssr: true, refresh: false })],
  // @solidjs/vite-plugin applies browser resolve conditions to tests unless the environment is explicitly node.
  test: {
    environment: "node",
    // The module cache keeps each source's resolved dependency paths until node_modules is deleted, and aube relinks dependencies without deleting it, so tests would keep running a replaced version.
    fsModuleCache: false,
    server: {
      deps: {
        // A production build imports its generated SSR module natively; inlining it would make Vitest re-transform the whole bundle.
        external: [
          /\/node_modules\//,
          /\/\.solid-static-render-[^/]+\/entry\.mjs$/,
        ],
      },
    },
  },
})
