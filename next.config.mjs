/** @type {import('next').NextConfig} */
const nextConfig = {
  // The saved development cache kept serving old copies of edited files,
  // even after a restart, so it is off. Only affects `npm run dev`.
  experimental: {
    turbopackFileSystemCacheForDev: false,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
