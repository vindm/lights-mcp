import { CookieStorageData } from '@aws-amplify/core/src/types';

const domain =
  process.env.NEXT_PUBLIC_DOMAIN || process.env.NEXT_PUBLIC_VERCEL_URL || 'localhost:3000';
const cookieStorageConfig: CookieStorageData = {
  domain: domain.split(':')[0],
  path: '/',
  expires: 365,
  sameSite: 'strict',
  secure: true
};

export default cookieStorageConfig;
