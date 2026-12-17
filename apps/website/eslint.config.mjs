import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Concept samples drive three.js imperatively (R3F useFrame mutates scene objects, the documented R3F pattern) and
  // detect WebGL/viewport once on mount. The React Compiler rules below flag those patterns, so they are relaxed here only.
  {
    files: ["src/components/concepts/**/*.tsx"],
    rules: { "react-hooks/immutability": "off", "react-hooks/set-state-in-effect": "off", "react-hooks/purity": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
