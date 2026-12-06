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

      "@stylistic/semi": [ "warn", "always" ],
      "@stylistic/comma-dangle": [ "warn", "always-multiline" ],
      "@stylistic/indent": [ "warn", 4 ],
      "@stylistic/quotes": [ "warn", "double", { avoidEscape: true } ],
      "@stylistic/list-style": [
        "warn",
        {
          singleLine: {
            spacing: "always",
          },
          overrides: {
            TSTypeParameterInstantiation: { singleLine: { spacing: "never" } },
            TSTypeParameterDeclaration: { singleLine: { spacing: "never" } },
          },
        },
      ],
      "@stylistic/comma-style": [ "warn", "last" ],
      "@stylistic/semi-spacing": [ "warn", { before: false, after: true } ],
      "@stylistic/space-infix-ops": "warn",
      "@stylistic/space-before-blocks": "warn",
      "@stylistic/arrow-spacing": "warn",
      "@stylistic/arrow-parens": [ "warn", "always" ],
      "@stylistic/no-trailing-spaces": "warn",
      "@stylistic/no-multi-spaces": "warn",
      "@stylistic/no-multiple-empty-lines": [
        "warn",
        { max: 2, maxEOF: 1, maxBOF: 0 },
      ],

      "@stylistic/member-delimiter-style": [
        "warn",
        {
          multiline: { delimiter: "semi", requireLast: true },
          singleline: { delimiter: "semi", requireLast: false },
        },
      ],
      "@stylistic/type-annotation-spacing": "warn",
      "@stylistic/type-generic-spacing": "warn",

      "@stylistic/jsx-indent-props": [ "warn", 4 ],
      "@stylistic/jsx-closing-bracket-location": [ "warn", "line-aligned" ],
      "@stylistic/jsx-tag-spacing": [
        "warn",
        {
          closingSlash: "never",
          beforeSelfClosing: "always",
          afterOpening: "never",
          beforeClosing: "allow",
        },
      ],
      "@stylistic/jsx-curly-spacing": [
        "warn",
        { when: "always", children: true },
      ],
    },
  },
]);