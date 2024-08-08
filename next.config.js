var path = require('path');

const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true'
});

/** @type {import('next').NextConfig} */
const nextConfig = withBundleAnalyzer({
  reactStrictMode: true, // Recommended for the `pages` directory, default in `app`.
  productionBrowserSourceMaps: true,
  typescript: {
    ignoreBuildErrors: true
  },
  eslint: {
    ignoreDuringBuilds: true
  },
  images: {
    domains: ['storage.superads.ai', 'superads-etl-prod.s3-accelerate.amazonaws.com']
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // don't resolve 'fs' module on the client to prevent this error on build --> Error: Can't resolve 'fs'
      config.resolve.fallback = {
        fs: false
      };
    }

    return config;
  },
  logging: {
    fetches: {
      fullUrl: true
    }
  },
  transpilePackages: ['nanoid', 'react-merge-refs', 'd3-format']
});

module.exports = nextConfig;
