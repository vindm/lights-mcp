'use client';

import { Amplify } from 'aws-amplify';
import amplifyConfig from '#/src/libs/amplify/amplifyConfig';

// import { cognitoUserPoolsTokenProvider } from 'aws-amplify/auth/cognito';
// import { CookieStorage } from 'aws-amplify/utils';
// import cookieStorageConfig from '#/src/config/cookieStorageConfig';
// cognitoUserPoolsTokenProvider.setKeyValueStorage(new CookieStorage(cookieStorageConfig));

Amplify.configure(amplifyConfig, { ssr: true });

export default function AmplifyInit() {
  // Render nothing - this component is only included so that the init code
  // above will run client-side
  return null;
}
