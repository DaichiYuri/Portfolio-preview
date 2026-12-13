import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  { ignores: [".next/**", "out/**", "node_modules/**", "next-env.d.ts", "test-results/**"] },
  {
    rules: {
      // Static export with unoptimized images: plain <img> with explicit sizes is intentional.
      "@next/next/no-img-element": "off",
    },
  },
  {
    // react-three-fiber's frame loop mutates three.js objects (uniforms, cameras, instance
    // matrices) every frame by design; the React Compiler immutability rule can't model that.
    files: ["src/components/three/**"],
    rules: { "react-hooks/immutability": "off" },
  },
];
export default config;
