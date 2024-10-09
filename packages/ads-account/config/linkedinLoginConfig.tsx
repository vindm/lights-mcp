export default {
  client_id: process.env.NEXT_PUBLIC_LINKEDIN_CLIENT_ID || '77jqd3b8yt72yn',
  scope: 'r_ads_reporting r_organization_social r_ads r_basicprofile',
  redirect_uri:
    process.env.NEXT_PUBLIC_LINKEDIN_REDIRECT_URI ||
    `https://${process.env.NEXT_PUBLIC_DOMAIN}/connect-callback/linkedin`,
  client_secret: process.env.LINKEDIN_CLIENT_SECRET || ''
};
