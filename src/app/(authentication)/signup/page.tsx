'use client';
import AuthenticationFlow from '#/src/components/auth/AuthenticationFlow';
import { AuthenticationFlowType } from '#/src/components/auth/AuthenticationFlowType';
import AuthenticationLayout from '#/src/components/auth/AuthenticationLayout';
import { AuthRedirecting } from '#/src/components/auth/AuthRedirecting';
import { NavAnchor } from '#/src/components/NavAnchor';

interface PageProps {
  searchParams: { next?: string; utm_from?: string };
}

export default function Page(props: PageProps) {
  return (
    <AuthenticationLayout header='Sign up' from={props.searchParams.utm_from} withCustomerLogos>
      <AuthenticationFlow
        type={AuthenticationFlowType.SIGNUP}
        initialValues={{}}
        nextUrl={props.searchParams.next}
        signupBottom={
          <div className='text-center mt-11 space-x-2'>
            <span className={'font-medium dark:text-gray-100'}>Already a member?</span>
            <NavAnchor href='/login'>Sign in here</NavAnchor>
          </div>
        }
      />
    </AuthenticationLayout>
  );
}
