import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  resolve: {
    alias: [
      { find: "server-only", replacement: at("./tests/unit/server-only.ts") },
      { find: /^@\/content\//, replacement: `${at("./content")}/` },
      { find: /^@\//, replacement: `${at("./src")}/` },
    ],
  },
  test: { include: ["tests/unit/**/*.test.ts"] },
});
