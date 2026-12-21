import { resolve } from "node:path";
import js from "@eslint/js";
import next from "@next/eslint-plugin-next";
import ts from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import { defineConfig, globalIgnores } from "eslint/config";
import prettier from "eslint-config-prettier/flat";
import a11y from "eslint-plugin-jsx-a11y";
import react from "eslint-plugin-react";
import hooks from "eslint-plugin-react-hooks";
import svelte from "eslint-plugin-svelte";
import turbo from "eslint-plugin-turbo";
import globals from "globals";

const webRoot = resolve(import.meta.dirname, "apps/web");

export default defineConfig(
  globalIgnores([
    "**/{.next,.svelte-kit,.turbo,.wrangler,build,coverage,dist,out}/**",
    "**/next-env.d.ts",
    "**/*.tsbuildinfo",
  ]),
  turbo.configs["flat/recommended"],
  // Next 15 probes the config file itself for the plugin. Scope its rules below.
  { plugins: next.flatConfig.recommended.plugins },
  {
    files: ["**/*.{js,mjs,cjs}"],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
  },
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: { parser: tsParser },
    plugins: { "@typescript-eslint": ts },
    rules: {
      "@typescript-eslint/ban-ts-comment": [
        "error",
        { "ts-nocheck": "allow-with-description" },
      ],
      "@typescript-eslint/no-duplicate-enum-values": "error",
      "@typescript-eslint/no-non-null-asserted-optional-chain": "error",
      "@typescript-eslint/no-unused-expressions": "error",
    },
  },
  {
    files: ["apps/solidweb/**/*.tsx"],
    // Vite replaces import.meta.env.DEV at compile time.
    rules: {
      "turbo/no-undeclared-env-vars": ["error", { allowList: ["^DEV$"] }],
    },
  },
  {
    files: ["{apps/web,packages/react}/**/*.{ts,tsx}"],
    extends: [
      react.configs.flat.recommended,
      react.configs.flat["jsx-runtime"],
      hooks.configs["recommended-latest"],
    ],
    settings: { react: { version: "detect" } },
    plugins: { "jsx-a11y": a11y },
    rules: {
      "react/prop-types": "off",
      "react/no-unknown-property": "off",
      "react/jsx-no-target-blank": "off",
      "jsx-a11y/alt-text": ["warn", { elements: ["img"], img: ["Image"] }],
      "jsx-a11y/aria-props": "warn",
      "jsx-a11y/aria-proptypes": "warn",
      "jsx-a11y/aria-unsupported-elements": "warn",
      "jsx-a11y/role-has-required-aria-props": "warn",
      "jsx-a11y/role-supports-aria-props": "warn",
    },
  },
  {
    files: ["apps/web/**/*.{js,ts,tsx}"],
    // When running inside apps/web, Next already uses that directory as its root.
    settings: { next: process.cwd() === webRoot ? {} : { rootDir: webRoot } },
    rules: {
      ...next.flatConfig.recommended.rules,
      "@next/next/no-img-element": "off",
    },
  },
  {
    files: ["apps/svelteweb/**/*.{ts,svelte}"],
    extends: [
      js.configs.recommended,
      ts.configs["flat/recommended"],
      svelte.configs.recommended,
    ],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
      parserOptions: { parser: tsParser, extraFileExtensions: [".svelte"] },
    },
  },
  prettier,
);
