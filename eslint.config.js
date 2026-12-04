import js from "@eslint/js";
import globals from "globals";
import stylistic from "@stylistic/eslint-plugin";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores([ "dist" ]),
  js.configs.recommended,
  ...tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  reactRefresh.configs.vite,
  {
    files: [ "**/*.{ts,tsx}" ],
    plugins: {
      "@stylistic": stylistic,
    },
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
          destructuredArrayIgnorePattern: "^_",
        },
      ],
      "@typescript-eslint/no-explicit-any": "off",
      "prefer-const": "error",

      "@stylistic/semi": [ "error", "always" ],
      "@stylistic/comma-dangle": [ "error", "always-multiline" ],
      "@stylistic/indent": [ "error", 4 ],
      "@stylistic/quotes": [ "error", "double", { avoidEscape: true } ],
      "@stylistic/list-style": [
        "error",
        {
          singleLine: {
            spacing: "always",
          },
        },
      ],
      "@stylistic/comma-style": [ "error", "last" ],
      "@stylistic/semi-spacing": [ "error", { before: false, after: true } ],
      "@stylistic/space-infix-ops": "error",
      "@stylistic/space-before-blocks": "error",
      "@stylistic/arrow-spacing": "error",
      "@stylistic/arrow-parens": [ "error", "always" ],
      "@stylistic/no-trailing-spaces": "error",
      "@stylistic/no-multi-spaces": "error",
      "@stylistic/no-multiple-empty-lines": [
        "error",
        { max: 2, maxEOF: 1, maxBOF: 0 },
      ],

      "@stylistic/member-delimiter-style": [
        "error",
        {
          multiline: { delimiter: "semi", requireLast: true },
          singleline: { delimiter: "semi", requireLast: false },
        },
      ],
      "@stylistic/type-annotation-spacing": "error",
      "@stylistic/type-generic-spacing": "error",

      "@stylistic/jsx-indent-props": [ "error", 4 ],
      "@stylistic/jsx-closing-bracket-location": [ "error", "line-aligned" ],
      "@stylistic/jsx-tag-spacing": [
        "error",
        {
          closingSlash: "never",
          beforeSelfClosing: "always",
          afterOpening: "never",
          beforeClosing: "allow",
        },
      ],
      "@stylistic/jsx-curly-spacing": [
        "error",
        { when: "always", children: true },
      ],
    },
  },
]);