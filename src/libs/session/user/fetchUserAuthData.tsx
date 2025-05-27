import { getCurrentUser } from '@aws-amplify/auth/server';
import { AuthUser } from 'aws-amplify/auth';
import { cookies } from 'next/headers';
import { runWithAmplifyServerContext } from '#/src/libs/amplify/amplifyServerUtils';

export async function fetchUserAuthData(): Promise<AuthUser> {
  return runWithAmplifyServerContext({
    nextServerContext: { cookies },
    operation: (contextSpec) => getCurrentUser(contextSpec)
  });
}
