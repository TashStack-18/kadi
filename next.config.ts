import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  // The page policy, with a new code for each visit, is in proxy.ts.
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "no-referrer" },
        { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
      ],
    },
    {
      // The reader runs in its own worker, which can load our files and nothing else.
      source: "/reader/:file*",
      headers: [
        {
          key: "Content-Security-Policy",
          value: "default-src 'none'; script-src 'self' 'wasm-unsafe-eval'; connect-src 'self'",
        },
        { key: "Cache-Control", value: "public, max-age=604800" },
      ],
    },
  ],
};

export default config;
