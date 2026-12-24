import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "node_modules/**", "docsplan/**", "next-env.d.ts"]),
  {
    // Only the HTTP client may call fetch.
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/services/http/**"],
    rules: {
      "no-restricted-globals": [
        "error",
        { name: "fetch", message: "Use httpClient inside a file in src/services." },
      ],
      "no-restricted-properties": [
        "error",
        { object: "window", property: "fetch", message: "Use httpClient inside a file in src/services." },
        { object: "globalThis", property: "fetch", message: "Use httpClient inside a file in src/services." },
      ],
    },
  },
  {
    // UI code talks to the store, never to the API.
    files: ["src/app/**/*.{ts,tsx}", "src/components/**/*.{ts,tsx}", "src/hooks/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            { group: ["@/services", "@/services/*", "**/services/http/*"], message: "Call a store action instead." },
          ],
        },
      ],
    },
  },
  {
    // Types, interfaces and enums live in src/types.
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/types/**"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "TSInterfaceDeclaration, TSTypeAliasDeclaration, TSEnumDeclaration",
          message: "Declare types, interfaces and enums in src/types.",
        },
      ],
    },
  },
]);
