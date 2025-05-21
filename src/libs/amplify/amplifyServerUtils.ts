import { createServerRunner } from '@aws-amplify/adapter-nextjs';
import amplifyConfig from '#/src/libs/amplify/amplifyConfig';
//cognitoUserPoolsTokenProvider.setKeyValueStorage(new CookieStorage(cookieStorageConfig));
export const { runWithAmplifyServerContext } = createServerRunner({
  config: amplifyConfig
});
