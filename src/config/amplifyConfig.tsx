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

    storageType: 'inMemory',

    oauth: {
        domain: process.env.NEXT_PUBLIC_COGNITO_AUTHENTICATION_DOMAIN,
        scope: ['phone', 'email', 'openid', 'profile', 'aws.cognito.signin.user.admin'],
        redirectSignIn: `${globalThis.origin}/oauth-callback`,
        redirectSignOut: `${globalThis.origin}`,
        responseType: 'code'
    }
};
