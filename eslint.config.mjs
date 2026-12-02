// ESLint 9 (configuration « flat ») avec la configuration officielle de Next.js : « next lint » a été retiré de
// Next.js 16.
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([...nextVitals, globalIgnores([".next/**", "out/**", "build/**", "coverage/**"])]);
