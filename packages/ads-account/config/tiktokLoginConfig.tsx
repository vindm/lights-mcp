export default {
  app_id: process.env.NEXT_PUBLIC_TIKTOK_APP_ID || '',
  scope: '',
  redirect_uri:
    process.env.NEXT_PUBLIC_TIKTOK_REDIRECT_URI ||
    `https://${process.env.NEXT_PUBLIC_DOMAIN}/connect-callback/tiktok`,
  client_secret: process.env.TIKTOK_APP_SECRET || ''
};
