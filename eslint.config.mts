import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import playwright from "eslint-plugin-playwright";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.browser,
      },
    },
  },
  {
    files: ["**/*.js"],
    languageOptions: { sourceType: "commonjs" },
  },
  tseslint.configs.recommended,
  {
    files: [
      "**/*.spec.ts",
      "**/*.test.ts",
      "**/api-tests/**/*.ts",
      "**/tests/**/*.ts",
    ],
    plugins: { playwright },
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-empty-object-type": "off",
      "playwright/no-focused-test": "error",
      "playwright/no-skipped-test": "warn",
    },
  },
]);
