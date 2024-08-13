import { createServerRunner } from '@aws-amplify/adapter-nextjs';
import amplifyConfig from '#/src/config/amplifyConfig';
//cognitoUserPoolsTokenProvider.setKeyValueStorage(new CookieStorage(cookieStorageConfig));
export const { runWithAmplifyServerContext } = createServerRunner({
  config: amplifyConfig
});
