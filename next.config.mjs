/** @type {import('next').NextConfig} */
const nextConfig = {
  // removed `output: 'export'` so API routes and server runtime work correctly
  reactStrictMode: true,
  swcMinify: true,

  eslint: {
    ignoreDuringBuilds: true,
  },

  typescript: {
    ignoreBuildErrors: true,
  },

  images: {
    unoptimized: true,
  },
};

export default nextConfig;
