import React from 'react';
import AuthenticationFlow from '#/src/components/auth/AuthenticationFlow';
import { AuthenticationFlowType } from '#/src/components/auth/AuthenticationFlowType';
import AuthenticationLayout from '#/src/components/auth/AuthenticationLayout';
import { AuthLoading } from '#/src/components/auth/AuthLoading';
import { NavAnchor } from '#/src/components/NavAnchor';

interface PageProps {
  searchParams: { next?: string; utm_from?: string };
}
function Page(props: PageProps) {
  const nextUrl = props.searchParams.next;

  return (
    <AuthenticationLayout from={props.searchParams.utm_from} withCustomerLogos>
      <AuthenticationFlow
        type={AuthenticationFlowType.LOGIN}
        initialValues={{}}
        nextUrl={nextUrl || '/'}
        loginBottom={
          <div className='text-center mt-11'>
            <span className={'font-medium dark:text-gray-100'}>Not a member?</span>{' '}
            <NavAnchor href='/signup'>Start a free account here</NavAnchor>
          </div>
        }
      />
    </AuthenticationLayout>
  );
}

export default Page;
