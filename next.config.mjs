import { createRequire } from "node:module";
import { wgslTurbopackRule } from "@vgpu/wgsl/next";

const require = createRequire(import.meta.url);

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Dev server (Turbopack)
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
      "*.wgsl": wgslTurbopackRule({ minify: true }),
    },
  },
  // Production build (`next build --webpack`): Hostinger's build server
  // lacks the glibc needed for Turbopack's native bindings.
  webpack(config) {
    config.module.rules.push({
      test: /\.wgsl$/,
      loader: require.resolve("@vgpu/wgsl/loader-webpack"),
      options: { minify: true },
    });
    return config;
  },
};

export default nextConfig;
