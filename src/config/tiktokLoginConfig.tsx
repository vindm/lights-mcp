export default {
  app_id: process.env.NEXT_PUBLIC_TIKTOK_APP_ID || '',
  scope: '',
  redirect_uri: `https://app.superads.ai/connect-callback/tiktok`,
  client_secret: process.env.TIKTOK_APP_SECRET || ''
};
