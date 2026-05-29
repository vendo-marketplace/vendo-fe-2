import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"
import prettierConfig from "eslint-config-prettier"

export default defineConfig([
  ...nextVitals,
  ...nextTs,

  /* ── Prettier — отключает ESLint-правила, конфликтующие с форматированием ── */
  prettierConfig,

  /* ── Кастомные правила проекта ─────────────────────────────────────────── */
  {
    rules: {
      /* React */
      "react/self-closing-comp": "warn",
      "react/jsx-curly-brace-presence": ["warn", { props: "never", children: "never" }],

      /* Imports */
      "no-duplicate-imports": "error",

      /* TypeScript */
      "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
      "@typescript-eslint/consistent-type-imports": ["warn", { prefer: "type-imports" }],
      "@typescript-eslint/no-explicit-any": "warn",

      /* Общие */
      "prefer-const": "error",
      "no-console": ["warn", { allow: ["warn", "error"] }],
      eqeqeq: ["error", "always"],
    },
  },

  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "node_modules/**",
  ]),
])
