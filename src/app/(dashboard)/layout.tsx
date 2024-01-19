import React from 'react';
import Gate from '#/src/app/(dashboard)/gate';
import { runWithAmplifyServerContext } from '#/src/utils/amplifyServerUtils';
import { cookies } from 'next/headers';
import { getCurrentUser } from '@aws-amplify/auth/server';
import { redirect } from 'next/navigation';

interface LayoutProps {
  children: React.ReactNode;
}

export const dynamic = 'force-dynamic';
export default async function Layout(props: LayoutProps) {
  try {
    const user = await runWithAmplifyServerContext({
      nextServerContext: { cookies },
      operation: (contextSpec) => getCurrentUser(contextSpec)
    });
    // todo: Move gate inside this function
    return <Gate>{props.children}</Gate>;
  } catch (error) {
    console.log('ERROR!!!');
    console.error(error);
    redirect('/login');
  }
}
