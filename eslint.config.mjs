import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier";

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  prettier,
  globalIgnores([
    ".next/**",
    "node_modules/**",
    "coverage/**",
    "playwright-report/**",
    "scratch/**",
  ]),
  {
    rules: {
      // Downgrade to warning — catch (error: any) is standard in TS server/client code
      "@typescript-eslint/no-explicit-any": "warn",
      // Allow console.error and console.warn (used in catch blocks throughout)
      "no-console": ["warn", { allow: ["error", "warn", "info"] }],
      // Downgrade setState-in-effect — loadData() in useEffect is the standard Next.js data fetch pattern
      "react-hooks/set-state-in-effect": "warn",
      // Downgrade unescaped entities — these are mostly content strings, not code bugs
      "react/no-unescaped-entities": "warn",
    },
  },
]);
