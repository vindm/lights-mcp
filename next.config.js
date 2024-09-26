/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true, // Recommended for the `pages` directory, default in `app`.
  productionBrowserSourceMaps: true,
  typescript: {
    ignoreBuildErrors: true
  },
  eslint: {
    ignoreDuringBuilds: true
  },
  images: {
    domains: [
      'storage.superads.ai',
      'superads-etl-prod.s3-accelerate.amazonaws.com',
      'files.superads.ai'
    ]
  },
  logging: {
    fetches: {
      fullUrl: true
    }
  },
  transpilePackages: ['nanoid', 'react-merge-refs', 'd3-format']
};

module.exports = nextConfig;
