'use client';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import AuthenticationLayout from '../../../components/auth/AuthenticationLayout';
import AuthenticationFlow, {
  AuthenticationFlowType
} from '#/src/components/auth/AuthenticationFlow';
import React from 'react';

function Page() {
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get('next') || undefined;

  return (
    <AuthenticationLayout>
      <AuthenticationFlow
        type={AuthenticationFlowType.LOGIN}
        initialValues={{}}
        nextUrl={nextUrl}
        loginBottom={
          <div className='text-center mt-6'>
            <b>Not a member?</b>{' '}
            <Link
              href='/signup'
              className='font-semibold leading-6 text-primary-4 hover:text-primary-5'
            >
              Start a free account here
            </Link>
          </div>
        }
      />
    </AuthenticationLayout>
  );
}

export default Page;
