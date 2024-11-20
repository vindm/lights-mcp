import React from 'react';
import AuthenticationFlow, {
  CurrentStep
} from '#/packages/authentication/components/AuthenticationFlow';
import { AuthenticationFlowType } from '#/packages/authentication/components/AuthenticationFlowType';
import AuthenticationLayout from '#/packages/authentication/components/AuthenticationLayout';
import { NavAnchor } from '#/src/components/NavAnchor';

interface PageProps {
  searchParams: { next?: string; utm_from?: string };
  authenticationFlowType: AuthenticationFlowType;
  currentStep?: CurrentStep;
}
function Page(props: PageProps) {
  const authenticationFlowType = props.authenticationFlowType || AuthenticationFlowType.LOGIN;

  const nextUrl = props.searchParams.next;

  return (
    <AuthenticationLayout
      header='Sign in'
      from={props.searchParams.utm_from}
      withTerms
      withIllustrations={false}
    >
      <AuthenticationFlow
        type={authenticationFlowType}
        currentStep={props.currentStep}
        initialValues={{}}
        nextUrl={nextUrl || '/'}
        loginBottom={
          <div className='text-center text-xs mt-11'>
            <span className={'font-medium dark:text-gray-100'}>No account?</span>{' '}
            <NavAnchor href='/signup'>Create one</NavAnchor>
          </div>
        }
      />
    </AuthenticationLayout>
  );
}

export default Page;
