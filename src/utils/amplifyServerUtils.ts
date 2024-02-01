import { createServerRunner } from '@aws-amplify/adapter-nextjs';
import amplifyConfig from '#/src/config/amplifyConfig';
import { CookieStorage } from 'aws-amplify/utils';
import cookieStorageConfig from '#/src/config/cookieStorageConfig';
import { cognitoUserPoolsTokenProvider } from 'aws-amplify/auth/cognito';
//cognitoUserPoolsTokenProvider.setKeyValueStorage(new CookieStorage(cookieStorageConfig));
export const { runWithAmplifyServerContext } = createServerRunner({
  config: amplifyConfig
});
