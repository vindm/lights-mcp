export default {
  app_id: process.env.NEXT_TIKTOK_APP_ID || '7346477774841839618',
  scope: '',
  redirect_uri: `https://app.superads.ai/connect-callback/tiktok`,
  client_secret: process.env.TIKTOK_APP_SECRET || ''
};
