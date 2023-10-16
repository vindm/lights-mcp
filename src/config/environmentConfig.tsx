export default {
    backendBaseUrl: process.env.NEXT_PUBLIC_BACKEND_BASE_URL || 'http://localhost:8080',
    isProduction: process.env.NODE_ENV === 'production',
    domain: process.env.NEXT_PUBLIC_DOMAIN || 'https://localhost:3000',
}