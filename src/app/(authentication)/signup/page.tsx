'use client';
import AuthenticationFlow from '#/packages/authentication/components/AuthenticationFlow';
import { AuthenticationFlowType } from '#/packages/authentication/components/AuthenticationFlowType';
import AuthenticationLayout from '#/packages/authentication/components/AuthenticationLayout';
import { NavAnchor } from '#/src/components/NavAnchor';

interface PageProps {
  searchParams: { next?: string; utm_from?: string };
}

export default function Page(props: PageProps) {
  return (
    <AuthenticationLayout
      header='Sign up'
      from={props.searchParams.utm_from}
      withTerms
      withIllustrations={false}
    >
      <AuthenticationFlow
        type={AuthenticationFlowType.SIGNUP}
        initialValues={{}}
        nextUrl={props.searchParams.next}
        signupBottom={
          <div className='text-center mt-11 space-x-2'>
            <span className={'font-medium text-xs dark:text-gray-100'}>Already a member?</span>
            <NavAnchor size='xs' href='/login'>
              Sign in here
            </NavAnchor>
          </div>
        }
      />
    </AuthenticationLayout>
  );
}
