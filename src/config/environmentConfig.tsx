export default {
    backendBaseUrl: import.meta.env.VITE_BACKEND_BASE_URL || 'http://localhost:8080',
    isProduction: import.meta.env.VITE_NODE_ENV === 'production',
    domain: import.meta.env.VITE_DOMAIN || 'https://localhost:5173',
}