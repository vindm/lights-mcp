export default {
    backendBaseUrl: process.env.BACKEND_BASE_URL || 'http://localhost:8080',
    isProduction: process.env.NODE_ENV === 'production',
    domain: process.env.DOMAIN || 'https://localhost:5173',
}