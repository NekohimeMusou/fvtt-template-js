import js from "@eslint/js";
import globals from "globals";
import { defineConfig, globalIgnores } from "eslint/config";
import eslintConfigPrettier from "eslint-config-prettier/flat";
import tseslint from "typescript-eslint";

// We need to tell eslint about some of the names Foundry makes available globally.
// Don't put deprecated globals here, use dot paths
const FOUNDRY_GLOBALS = {
  CONFIG: "readonly",
  CONST: "readonly",
  foundry: "readonly",
  game: "readonly",
};

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,d.ts}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: { ...globals.browser, ...FOUNDRY_GLOBALS } },
    rules: {
      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    },
  },
  tseslint.configs.recommendedTypeChecked,
  globalIgnores(["foundry/**/*"]),
  eslintConfigPrettier,
]);
