import { ResourcesConfig } from '@aws-amplify/core';
import { config as appConfig } from '#/src/config';

const domain = appConfig.domain;

const config: ResourcesConfig = {
  Auth: {
    Cognito: {
      userPoolId: appConfig.userPoolId,
      userPoolClientId: appConfig.userPoolClientId,
      loginWith: {
        oauth: {
          domain: appConfig.userOAuthDomain,
          scopes: ['phone', 'email', 'openid', 'profile', 'aws.cognito.signin.user.admin'],
          redirectSignIn: [`https://${domain}/oauth-callback`],
          redirectSignOut: [`https://${domain}/logout`],
          responseType: 'code'
        }
      }
    }
  }
};

export default config;
