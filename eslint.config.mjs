import { createRequire } from "node:module";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const requireFromNext = createRequire(require.resolve("eslint-config-next"));
const { FlatCompat } = requireFromNext("@eslint/eslintrc");
const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) });

const config = [
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts", "playwright-report/**", "test-results/**"] },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  { rules: { "no-console": ["error", { allow: ["error"] }] } },
];
export default config;
