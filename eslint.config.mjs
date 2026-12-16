import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"
import stylex from "@stylexjs/eslint-plugin"

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  { files: ["registry/wlkr/text-link.tsx"], rules: { "@next/next/no-img-element": "off" } },
  {
    files: ["registry/wlkr/**/*.{ts,tsx}"],
    plugins: { "@stylexjs": stylex },
    rules: {
      "@stylexjs/valid-styles": "error",
      "@stylexjs/no-unused": "error",
      "@stylexjs/no-legacy-contextual-styles": "error",
      "@stylexjs/no-conflicting-props": "error",
      "@stylexjs/enforce-extension": "error",
    },
  },
  globalIgnores([".next/**", ".wrangler/**", "out/**", "output/**", "next-env.d.ts"]),
])
