import type { NextConfig } from "next";

/** True sends every /learn address to the subdomain. Set to false to go back to /learn. */
const LEARN_ON_SUBDOMAIN = true;
const LEARN_URL = "https://learn.phantomiretechnologies.com";
const LEARN_HOST = { type: "host" as const, value: "learn.phantomiretechnologies.com" };

/** Sent with every page. They tell browsers to refuse common tricks. */
const SAFETY = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" }, // other sites cannot show ours inside theirs
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

/**
 * What Learn's pages may load. Student code runs on the page, so inline scripts
 * must stay allowed, but nothing can send data anywhere except our own database.
 */
const LEARN_RULES = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "media-src 'self' data: https:",
  "frame-src 'self' https:",
  "connect-src 'self' https://vwrmtwswnydrbzxsfclt.supabase.co",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'self'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,

  async headers() {
    return [
      { source: "/:path*", headers: SAFETY },
      { source: "/:path*", has: [LEARN_HOST], headers: [{ key: "Content-Security-Policy", value: LEARN_RULES }] },
    ];
  },

  images: {
    // Ambassador photos uploaded from the admin panel live in Supabase Storage.
    remotePatterns: [{ protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" }],
  },

  /*
   * PHANTOMIRE LEARN
   * Its source is in /learn and scripts/build-learn.mjs builds it into public/learn.
   * It has two addresses:
   *   learn.phantomiretechnologies.com   the app's own address
   *   www.phantomiretechnologies.com/learn
   * Links inside it depend on the page's folder, so /learn must open index.html.
   */
  async redirects() {
    if (LEARN_ON_SUBDOMAIN) {
      return [
        // The old courses page. Learn has taken its place.
        { source: "/courses", missing: [LEARN_HOST], destination: LEARN_URL, permanent: false },
        { source: "/learn", missing: [LEARN_HOST], destination: LEARN_URL, permanent: false },
        { source: "/learn/:page*", missing: [LEARN_HOST], destination: `${LEARN_URL}/:page*`, permanent: false },
      ];
    }
    return [{ source: "/learn", destination: "/learn/index.html", permanent: false }];
  },

  async rewrites() {
    return {
      // On the subdomain, every address is a Learn page or file.
      beforeFiles: [
        { source: "/", has: [LEARN_HOST], destination: "/learn/index.html" },
        { source: "/:page((?!learn/).+\\.[a-z0-9]+)", has: [LEARN_HOST], destination: "/learn/:page" },
        { source: "/:page((?!learn/)[^.]+)", has: [LEARN_HOST], destination: "/learn/:page.html" },
      ],
      // Lets /learn/join open /learn/join.html
      afterFiles: [{ source: "/learn/:page*", destination: "/learn/:page*.html" }],
      fallback: [],
    };
  },
};

export default nextConfig;
