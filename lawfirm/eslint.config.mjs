import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Demo photography comes from remote Unsplash URLs and there is no
      // storage pipeline yet; next/image would need remotePatterns + a loader.
      "@next/next/no-img-element": "off",
      // Fonts are linked in the App Router layout head; the rule targets pages/.
      "@next/next/no-page-custom-font": "off",
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
