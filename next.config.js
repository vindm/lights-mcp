/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true, // Recommended for the `pages` directory, default in `app`.
    productionBrowserSourceMaps: true,
    typescript: {
        ignoreBuildErrors: true,
    },
    webpack: (config, {isServer}) => {
        if (!isServer) {
            // don't resolve 'fs' module on the client to prevent this error on build --> Error: Can't resolve 'fs'
            config.resolve.fallback = {
                fs: false
            }
        }

        return config;
    }
}

module.exports = nextConfig
