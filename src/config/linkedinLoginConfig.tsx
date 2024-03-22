export default {
  client_id: process.env.NEXT_PUBLIC_LINKEDIN_CLIENT_ID || '77jqd3b8yt72yn',
  scope:
    'r_ads_reporting r_organization_social rw_organization_admin w_member_social r_ads w_organization_social rw_ads r_basicprofile r_organization_admin r_1st_connections_size',
  redirect_uri:
    process.env.NEXT_PUBLIC_LINKEDIN_REDIRECT_URI ||
    'https://localhost:3000/connect-callback/linkedin',
  client_secret: process.env.LINKEDIN_CLIENT_SECRET || null
};
