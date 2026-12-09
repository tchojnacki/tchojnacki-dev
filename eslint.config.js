// @ts-check

import eslint from "@eslint/js"
import vitest from "@vitest/eslint-plugin"
import astro from "eslint-plugin-astro"
import betterTailwindcss from "eslint-plugin-better-tailwindcss"
import reactHooks from "eslint-plugin-react-hooks"
import storybook from "eslint-plugin-storybook"
import unicorn from "eslint-plugin-unicorn"
import { defineConfig, globalIgnores } from "eslint/config"
import tseslint from "typescript-eslint"

export default defineConfig([
  globalIgnores(["dist/", ".astro/", "coverage/", "storybook-static/"]),
  {
    linterOptions: { reportUnusedDisableDirectives: "error" },
    languageOptions: {
      parserOptions: { projectService: true },
    },
  },
  eslint.configs.recommended,
  tseslint.configs.strictTypeChecked,
  unicorn.configs.unopinionated,
  reactHooks.configs.flat["recommended-latest"],
  astro.configs.recommended,
  astro.configs["jsx-a11y-recommended"],
  // @ts-expect-error -- eslint-plugin-storybook types break under exactOptionalPropertyTypes
  storybook.configs["flat/recommended"],
  betterTailwindcss.configs.correctness,
  {
    settings: {
      "better-tailwindcss": { entryPoint: "src/global.css" },
    },
    rules: {
      "better-tailwindcss/no-duplicate-classes": "error",
      "better-tailwindcss/no-deprecated-classes": "warn",
      "better-tailwindcss/enforce-canonical-classes": "warn",
      "better-tailwindcss/no-unknown-classes": ["error", { ignore: ["^dark$"] }],
    },
  },
  {
    files: ["**/*.test.ts"],
    extends: [vitest.configs.recommended],
    settings: { vitest: { typecheck: true } },
    rules: { "better-tailwindcss/no-unknown-classes": "off" },
  },
  {
    files: ["**/*.astro"],
    languageOptions: { parserOptions: { projectService: false, project: true } },
  },
  {
    rules: {
      "no-console": "error",
      eqeqeq: "error",
      "@typescript-eslint/strict-boolean-expressions": "error",
      "@typescript-eslint/switch-exhaustiveness-check": "error",
      "@typescript-eslint/restrict-template-expressions": ["error", { allowNumber: true }],
      "@typescript-eslint/no-non-null-assertion": "off",
      "no-restricted-imports": [
        "error",
        {
          paths: [{ name: "preact", message: 'Import from "react" (aliased to preact/compat).' }],
          patterns: [
            {
              group: [
                "preact/*",
                "@preact/*",
                "@nanostores/preact",
                "@tabler/icons-preact",
                "@storybook/preact-vite",
              ],
              message: "Import the React counterpart (aliased to Preact).",
            },
          ],
        },
      ],
    },
  },
])
