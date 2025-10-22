'use client';
import { CheckIcon } from '@heroicons/react/20/solid';
import Script from 'next/script';
import { use } from 'react';
import AuthenticationFlow from '#/packages/authentication/components/AuthenticationFlow';
import { AuthenticationFlowType } from '#/packages/authentication/components/AuthenticationFlowType';
import AuthenticationLayoutV2 from '#/packages/authentication/components/AuthenticationLayoutV2';
import { NavAnchor } from '#/src/components/NavAnchor';
import { LogoImg } from '#/src/components/Page/Logo/LogoImg';
import { URL_FROM_PARAM } from '#/src/libs/session/consts';

interface PageProps {
  searchParams: Promise<{ next?: string; [key]?: string }>;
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

  return (
    <>
      <AuthenticationLayoutV2
        header={
          <div className='flex flex-col gap-3'>
            <div className='md:hidden mb-3'>
              <LogoImg width={30} />
            </div>

            <h2 className='hidden md:block text-gray-800 text-4xl font-semibold leading-10'>
              Create account
            </h2>
            <h2 className='md:hidden text-gray-800 text-xl font-semibold'>
              Join 7,000+ teams using Superads to win in paid social!
            </h2>
            <div className='flex min-[1368px]:items-center items-start gap-x-2 2xl:gap-x-6 flex-col min-[1368px]:flex-row max-w-[660px] flex-wrap'>
              <Advantage title='No credit card needed' />
              <Advantage title='Unlimited ad spend' />
              <Advantage title='Unlimited users' />
            </div>
          </div>
        }
        from={searchParams[URL_FROM_PARAM]}
        withTerms
        withIllustrations
      >
        <AuthenticationFlow
          type={AuthenticationFlowType.SIGNUP}
          initialValues={{}}
          nextUrl={searchParams.next}
          signupBottom={
            <div className='text-center mt-8 space-x-2'>
              <span className={'text-xs text-gray-400'}>Already a member?</span>
              <NavAnchor size='xs' href='/login'>
                Sign in here
              </NavAnchor>
            </div>
          }
        />
      </AuthenticationLayoutV2>

      <Script id='getreditus-tracking' strategy='afterInteractive'>
        {`(function (w, d, s, p, t) { w.gr = w.gr || function () { w.gr.ce = 60; w.gr.q = w.gr.q || []; w.gr.q.push(arguments); }; p = d.getElementsByTagName(s)[0]; t = d.createElement(s); t.async = true; t.src = "https://script.getreditus.com/v2.js"; p.parentNode.insertBefore(t, p); })(window, document, "script"); gr("initCustomer", "0a906708-b594-41f8-b841-41445d034539"); gr("track", "pageview");`}
      </Script>
    </>
  );
}
