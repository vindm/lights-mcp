import React from 'react';
import AuthenticationFlow, {
  CurrentStep
} from '#/packages/authentication/components/AuthenticationFlow';
import { AuthenticationFlowType } from '#/packages/authentication/components/AuthenticationFlowType';
import AuthenticationLayoutV2 from '#/packages/authentication/components/AuthenticationLayoutV2';
import { NavAnchor } from '#/src/components/NavAnchor';

interface PageProps {
  searchParams: Promise<{ next?: string; utm_from?: string }>;
  authenticationFlowType: AuthenticationFlowType;
  currentStep?: CurrentStep;
}
async function Page(props: PageProps) {
  const authenticationFlowType = props.authenticationFlowType || AuthenticationFlowType.LOGIN;

  const nextUrl = (await props.searchParams).next;

  return (
    <AuthenticationLayoutV2
      header='Log in to your account'
      leftBlockTitle={'Log in and keep winning in paid social with Superads!'}
      withTerms
      withIllustrations
    >
      <AuthenticationFlow
        type={authenticationFlowType}
        currentStep={props.currentStep}
        initialValues={{}}
        nextUrl={nextUrl ?? '/'}
        loginBottom={
          <div className='text-center text-xs mt-8'>
            <span className={'font-medium dark:text-gray-100'}>No account?</span>{' '}
            <NavAnchor href='/signup'>Create one</NavAnchor>
          </div>
        }
      />
    </AuthenticationLayoutV2>
  );
}

export default Page;
