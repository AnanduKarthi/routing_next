// eslint.config.mjs
import { FlatCompat } from "@eslint/eslintrc";
import js from "@eslint/js";
import globals from "globals";

// import.meta.dirname needs Node >= 20.11
const compat = new FlatCompat({ baseDirectory: import.meta.dirname });

export default [
  js.configs.recommended,
  // Pull in Next's shareable config (includes react, react-hooks, a11y)
  ...compat.config({
    extends: ["next/core-web-vitals", "next/typescript"], // drop 'next/typescript' if JS-only
  }),
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      // your overrides here
      // 'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },
  {
    ignores: [".next/**", "node_modules/**", "dist/**"],
  },
];
