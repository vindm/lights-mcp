'use client';

import { CheckIcon } from '@heroicons/react/20/solid';
import { useVariant } from '@unleash/nextjs';
import { use, useEffect } from 'react';
import { useAnalytics } from '#/packages/analytics';
import AuthenticationFlow from '#/packages/authentication/components/AuthenticationFlow';
import { AuthenticationFlowType } from '#/packages/authentication/components/AuthenticationFlowType';
import AuthenticationLayoutV2 from '#/packages/authentication/components/AuthenticationLayoutV2';
import AuthenticationLayoutV3 from '#/packages/authentication/components/AuthenticationLayoutV3';
import { classNames } from '#/packages/ui';
import { NavAnchor } from '#/src/components/NavAnchor';
import { LogoImg } from '#/src/components/Page/Logo/LogoImg';

interface PageProps {
  searchParams: Promise<{ next?: string; variant?: string; [key: string]: string | undefined }>;
}

const Advantage = ({ title }: { title: string }) => {
  return (
    <div className='flex items-center gap-1 text-gray-800/80 text-nowrap'>
      <CheckIcon className='w-4 h-4' />
      <span className='text-sm font-normal leading-6'>{title}</span>
    </div>
  );
};

export default function Page(props: PageProps) {
  const searchParams = use(props.searchParams);
  const variant = useVariant('superads.sign-up-page');
  const variantValue = variant?.payload?.value;
  const isBlurredBg = variantValue === 'blurred-bg' || searchParams.variant === 'blurred-bg';
  const analytics = useAnalytics();

  useEffect(() => {
    analytics.track('superads.sign-up-page', { variantValue });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variantValue]);

  const AuthenticationLayout = isBlurredBg ? AuthenticationLayoutV3 : AuthenticationLayoutV2;

  return (
    <>
      <AuthenticationLayout
        header={
          <div className='flex flex-col gap-3'>
            <div className='md:hidden mb-3'>
              <LogoImg width={30} />
            </div>

            <h2 className='hidden md:block text-gray-800 text-4xl font-semibold leading-9'>
              Create account
            </h2>
            <h2
              className={classNames(
                'text-gray-800 text-base font-normal',
                !isBlurredBg ? 'md:hidden font-semibold text-xl' : ''
              )}
            >
              Join 7,000+ teams using Superads to win in paid social!
            </h2>
            <div className='flex min-[1368px]:items-center items-start gap-x-2 2xl:gap-x-6 flex-col min-[1368px]:flex-row max-w-[660px] flex-wrap'>
              <Advantage title='No credit card needed' />
              <Advantage title='Unlimited ad spend' />
              <Advantage title='Unlimited users' />
            </div>
          </div>
        }
        withTerms
        withIllustrations
      >
        <AuthenticationFlow
          type={AuthenticationFlowType.SIGNUP}
          initialValues={{}}
          nextUrl={searchParams.next}
          signupBottom={
            <div className='text-center mt-4 space-x-2'>
              <span className={'text-xs text-gray-400'}>Already a member?</span>
              <NavAnchor size='xs' href='/login'>
                Sign in here
              </NavAnchor>
            </div>
          }
        />
      </AuthenticationLayout>
    </>
  );
}
