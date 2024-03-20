import React from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@aws-amplify/auth/server';
import { runWithAmplifyServerContext } from '#/src/utils/amplifyServerUtils';

export const userSidCookieName = 'connect.sid';
export const generateUserSid = () => `${Math.floor(Math.random() * 1_000_000_000)}`;
export const getUserSid = async () => cookies().get(userSidCookieName)?.value;

export const getUserId = async () => {
  try {
    const res = await getUserData();

    return res.userId;
  } catch (e) {
    return getUserSid();
  }
};

export async function getUserData() {
  return runWithAmplifyServerContext({
    nextServerContext: { cookies },
    operation: (contextSpec) => getCurrentUser(contextSpec)
  });
}

export async function checkUserAuth(opts?: { onError: (err: any) => any }) {
  try {
    // throw new Error('not logged in');
    await getUserData();
  } catch (error: any) {
    const { onError = () => redirect('/login') } = opts || {};

    console.error(error);

    return onError?.(error);
  }
}

export const WithUserAuthRequired = (Component: React.FC<any>) => async (props: any) => {
  try {
    await checkUserAuth();
  } catch (error) {
    console.error(error);
    return redirect('/login');
  }

  return <Component {...props} />;
};
