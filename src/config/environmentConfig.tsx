export default {
    isProduction: process.env.NODE_ENV === 'production',
    domain: process.env.NEXT_PUBLIC_DOMAIN || 'https://localhost:3000',
}
