export type Config = {
  env: 'development' | 'test' | 'production';
  vercelEnv: string;
  domain: string;
  appVersion: string;
  isProduction: boolean;

  apiUrl: string;
  adgenApiUrl: string;
  superadsExporterUrl: string;

  ddService: string;
  stripeOrgId: string;
  analyticsApiKey: string;
  userflowToken: string;
  siteshotToken: string;
  churnkeyAppId: string;

  pusherAppKey: string;
  pusherCluster: string;

  userPoolId: string;
  userPoolClientId: string;
  userOAuthDomain: string;

  openaiApiKey: string;

  fbAppId: string;
  fbLoginConfigId: string;

  reditusProductId: string;
  reditusProductSecret: string;

  linkedinClientId: string;
  linkedinClientSecret: string;
  linkedinRedirectUri: string;

  tiktokAppId: string;
  tiktokAppSecret: string;
  tiktokRedirectUri: string;

  googleAdsClientId: string;
  googleDeveloperToken: string;
  googleClientSecret: string;

  copilotStreamChannel: 'http' | 'pusher';
};

const config = {} as Config;

config.env = process.env.NODE_ENV || 'development';
config.isProduction = config.env === 'production';
config.vercelEnv = process.env.NEXT_PUBLIC_VERCEL_ENV || '';
config.domain = process.env.NEXT_PUBLIC_DOMAIN || config.vercelEnv || 'https://localhost:3000';
config.appVersion = process.env.NEXT_PUBLIC_APP_VERSION || '';

config.apiUrl = process.env.BACKEND_BASE_URL || '';
config.adgenApiUrl = process.env.ADGEN_API_URL || config.apiUrl || 'http://127.0.0.1:8000/api';
config.superadsExporterUrl = process.env.SUPERADS_EXPORTER_URL || '';

config.ddService = process.env.NEXT_PUBLIC_DD_SERVICE || '';
config.analyticsApiKey = process.env.NEXT_PUBLIC_SEGMENT_WRITE_KEY || 'NO_KEY';
config.userflowToken = process.env.NEXT_PUBLIC_USERFLOW_TOKEN || '';
config.siteshotToken = process.env.SITESHOT_API_KEY || '';
config.stripeOrgId = process.env.NEXT_PUBLIC_STRIPE_ORG_ID || '';
config.churnkeyAppId = process.env.NEXT_PUBLIC_CHURNKEY_APP_ID || '';

config.pusherAppKey = process.env.NEXT_PUBLIC_PUSHER_APP_KEY || 'd536fb6ce309647bd276';
config.pusherCluster = process.env.NEXT_PUBLIC_PUSHER_CLUSTER || 'us2';

config.openaiApiKey = process.env.OPENAI_API_KEY || '';

config.fbAppId = process.env.NEXT_PUBLIC_FB_APP_ID || '188012497406477';
config.fbLoginConfigId = process.env.NEXT_PUBLIC_FB_LOGIN_CONFIG_ID || '6829127700436591';

config.reditusProductId = process.env.NEXT_PUBLIC_REDITUS_PRODUCT_ID || 'superads';
config.reditusProductSecret = process.env.REDITUS_PRODUCT_SECRET || '';

config.linkedinClientId = process.env.NEXT_PUBLIC_LINKEDIN_CLIENT_ID || '77jqd3b8yt72yn';
config.linkedinClientSecret = process.env.LINKEDIN_CLIENT_SECRET || '';
config.linkedinRedirectUri =
  process.env.NEXT_PUBLIC_LINKEDIN_REDIRECT_URI ||
  `https://${config.domain}/connect-callback/linkedin`;

config.tiktokAppId = process.env.NEXT_PUBLIC_TIKTOK_APP_ID || '';
config.tiktokAppSecret = process.env.TIKTOK_APP_SECRET || '';
config.tiktokRedirectUri =
  process.env.NEXT_PUBLIC_TIKTOK_REDIRECT_URI || `https://${config.domain}/connect-callback/tiktok`;

config.googleAdsClientId = process.env.GOOGLE_ADS_CLIENT_ID || '';

config.googleDeveloperToken = process.env.GOOGLE_ADS_DEVELOPER_TOKEN || '';
config.googleClientSecret = process.env.GOOGLE_ADS_CLIENT_SECRET || '';

config.userPoolId = process.env.NEXT_PUBLIC_COGNITO_USER_POOL_ID || '';
config.userPoolClientId = process.env.NEXT_PUBLIC_COGNITO_WEB_CLIENT_ID || '';
config.userOAuthDomain = process.env.NEXT_PUBLIC_COGNITO_AUTHENTICATION_DOMAIN || '';

config.copilotStreamChannel = process.env.COPILOT_CHANNEL || 'pusher'; // 'http' | 'pusher'

export { config };
