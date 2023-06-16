export default {
    baseUrl: import.meta.env.BACKEND_BASE_URL || 'http://localhost:8080/superads',
    isProduction: import.meta.env.NODE_ENV === 'production',
}