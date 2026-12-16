/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: __dirname,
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
