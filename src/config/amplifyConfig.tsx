function transformToCookieDomain(origin: string): string {
  const url = new URL(origin);
  return url.hostname;
}

const domain = process.env.NEXT_PUBLIC_DOMAIN || process.env.NEXT_PUBLIC_VERCEL_URL;

export default {
  // REQUIRED - Amazon Cognito Region
  region: process.env.NEXT_PUBLIC_COGNITO_REGION,

  // OPTIONAL - Amazon Cognito User Pool ID
  userPoolId: process.env.NEXT_PUBLIC_COGNITO_USER_POOL_ID,

  // OPTIONAL - Amazon Cognito Web Client ID (26-char alphanumeric string)
  userPoolWebClientId: process.env.NEXT_PUBLIC_COGNITO_WEB_CLIENT_ID,
  // mandatorySignIn: false,

  // OPTIONAL - Manually set the authentication flow type. Default is 'USER_SRP_AUTH'
  //authenticationFlowType: process.env.NEXT_PUBLIC_COGNITO_AUTHENTICATION_FLOW_TYPE,

  cookieStorage: {
    // - Cookie domain (only required if cookieStorage is provided)
    domain: domain?.split(':')[0],
    // (optional) - Cookie path
    path: '/',
    // (optional) - Cookie expiration in days
    expires: 365,
    // (optional) - See: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Set-Cookie/SameSite
    sameSite: 'strict',
    // (optional) - Cookie secure flag
    // Either true or false, indicating if the cookie transmission requires a secure protocol (https).
    secure: true
  },

  oauth: {
    domain: process.env.NEXT_PUBLIC_COGNITO_AUTHENTICATION_DOMAIN,
    scope: ['phone', 'email', 'openid', 'profile', 'aws.cognito.signin.user.admin'],
    redirectSignIn: `https://${domain}/oauth-callback`,
    redirectSignOut: `https://${domain}`,
    responseType: 'code'
  }
};
