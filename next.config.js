/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: __dirname,
  // Placements now live on the main site; send old links and bookmarks there.
  async redirects() {
    return [
      {
        source: "/placements",
        destination: "https://academically.com/success-stories/",
        permanent: false,
      },
    ];
  },
  // Keep the whole site out of search engines. Not blocked in robots.txt on
  // purpose: crawlers must be able to fetch a page to see this header.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  images: {
    // Keep in sync with shouldOptimizeImage() in src/utils/imageHelpers.js
    remotePatterns: [
      {
        protocol: "https",
        hostname: "s3.ap-south-1.amazonaws.com",
        pathname: "/assets.academically.com/**",
      },
      {
        protocol: "https",
        hostname: "assets.academically.com",
      },
    ],
    // Uploaded files get a new UUID name, so cached versions never go stale.
    minimumCacheTTL: 31536000,
  },
};

module.exports = nextConfig;
