// next.config.mjs
// @ts-check

/** @type {import('next').NextConfig} */
const nextConfig = {

  reactStrictMode: true,

  eslint: {
    ignoreDuringBuilds: true,
  },

  typescript: {
    ignoreBuildErrors: true,
  },

  images: {
    unoptimized: true,
  },

  productionBrowserSourceMaps: true,
};

export default nextConfig;
