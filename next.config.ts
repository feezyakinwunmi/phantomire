import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Ambassador photos uploaded from the admin panel live in Supabase Storage.
    remotePatterns: [{ protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" }],
  },

  // Phantomire Learn lives in /learn and is built into public/learn (scripts/build-learn.mjs).
  // Its links depend on the page's folder, so /learn itself must open the index page.
  async redirects() {
    return [{ source: "/learn", destination: "/learn/index.html", permanent: false }];
  },

  // Lets /learn/join open /learn/join.html
  async rewrites() {
    return [{ source: "/learn/:page*", destination: "/learn/:page*.html" }];
  },
};

export default nextConfig;
