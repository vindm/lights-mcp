/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true, // Recommended for the `pages` directory, default in `app`.
  productionBrowserSourceMaps: true,
  typescript: {
    ignoreBuildErrors: true
  },
  eslint: {
    ignoreDuringBuilds: true
  },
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
  transpilePackages: ['nanoid', 'uuid', 'react-merge-refs', 'd3-format'],
  experimental: {
    serverComponentsExternalPackages: ['playwright', '@sparticuz/chromium-min']
  }
};
