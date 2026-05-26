import js from "@eslint/js";
import tsparser from "@typescript-eslint/parser";

export default [
  {
    ignores: ["dist/**/*", "node_modules/**/*"]
  },
  js.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parser: tsparser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: {
          jsx: true
        }
      }
    },
    rules: {
      "no-unused-vars": "off",
      "no-undef": "off",
      "no-empty": "off",
      "no-case-declarations": "off",
      "no-mixed-spaces-and-tabs": "off"
    }
  }
];
