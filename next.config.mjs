import { createRequire } from "node:module";
import { wgslTurbopackRule } from "@vgpu/wgsl/next";

const require = createRequire(import.meta.url);

/**
 * Security headers on every response.
 * The CSP only covers framing, <base>, forms and plugins: a script-src policy
 * would need per-request nonces, which would stop static pages being prerendered.
 */
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    // frame-ancestors: no other site can show these pages in a frame (clickjacking).
    value: "frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'",
  },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  // Browsers ignore this over plain http, so it is harmless in development.
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Don't advertise "X-Powered-By: Next.js" to attackers.
  poweredByHeader: false,
  headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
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
