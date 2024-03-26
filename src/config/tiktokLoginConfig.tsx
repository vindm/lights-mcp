export default {
  app_id: process.env.NEXT_PUBLIC_TIKTOK_APP_ID,
  scope: '',
  redirect_uri:
    process.env.NEXT_PUBLIC_DOMAIN === 'superads-feat-sh-tiktok-auth.superside.dev'
      ? 'https://superads-feat-sh-tiktok-auth.superside.dev/connect-callback/tiktok'
      : `https://app.superads.ai/connect-callback/tiktok`,
  client_secret: process.env.TIKTOK_APP_SECRET || ''
};
