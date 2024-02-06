import Link from 'next/link';
import AuthenticationLayout from '../../../components/auth/AuthenticationLayout';
import AuthenticationFlow from '#/src/components/auth/AuthenticationFlow';
import React from 'react';
import { AuthenticationFlowType } from '#/src/components/auth/AuthenticationFlowType';

interface PageProps {
  searchParams: { next?: string };
}
function Page(props: PageProps) {
  const nextUrl = props.searchParams.next;

  return (
    <AuthenticationLayout>
      <AuthenticationFlow
        type={AuthenticationFlowType.LOGIN}
        initialValues={{}}
        nextUrl={nextUrl || '/'}
        loginBottom={
          <div className='text-center mt-10'>
            <span className={'font-semibold'}>Not a member?</span>{' '}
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
