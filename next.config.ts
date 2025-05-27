import path from 'path';
import bundleAnalyzer from '@next/bundle-analyzer';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  productionBrowserSourceMaps: true,
  typescript: {
    ignoreBuildErrors: true
  },
  eslint: {
    ignoreDuringBuilds: true
  },
  devIndicators: false,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.googleusercontent.com', port: '' },
      { protocol: 'https', hostname: '**.superads.ai', port: '' },
      { protocol: 'https', hostname: 'superads-etl-prod.s3-accelerate.amazonaws.com', port: '' },
      { protocol: 'https', hostname: 's3.us-west-2.amazonaws.com', port: '' },
      { protocol: 'https', hostname: '**.facebook.com', port: '' },
      { protocol: 'https', hostname: 'replicate.delivery', port: '' },
      { protocol: 'https', hostname: 'img.youtube.com', port: '' }
    ]
  },
  logging: {
    fetches: {
      fullUrl: true
    }
  },
  turbopack: {
    root: path.join(__dirname, '..')
  },
  transpilePackages: ['nanoid', 'uuid', 'react-merge-refs', 'd3-format']
};

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true'
});

export default withBundleAnalyzer(nextConfig);
