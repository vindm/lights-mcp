'use client';
import React from 'react';
import Image from 'next/image';
import { classNames, Spinner } from '#/packages/ui';
import { Anchor } from '#/src/components/NavAnchor';
import Logo from '../../assets/logo.svg';
import LogoLight from '../../assets/logo_light.svg';
import starsImg from './stars.svg';
import { CustomerLogos } from './CustomerLogos';
import { MarketersIllustartion } from './MarketersIllustartion';
import { CreativesIllustartion } from './CreativesIllustartion';

export default function AuthenticationLayout(props: {
  from?: string;
  header?: React.ReactNode;
  withCustomerLogos?: boolean;
  children: React.ReactNode;
}) {
  const { from, withCustomerLogos } = props;
  const isDark = from === 'lp';

  return (
    <div
      className={classNames(
        'relative h-screen overflow-y-auto',
        'bg-neutral-1 dark:bg-[#0b1926]',
        'text-black dark:text-gray-100',
        {
          dark: isDark
        }
      )}
      id={props.id}
    >
      <div
        className={`fixed top-0 left-0 inset-0`}
        style={{
          backgroundImage: `url(${starsImg.src})`,
          backgroundSize: 'cover',
          backgroundRepeat: 'repeat-y'
        }}
      />
      <div
        className={classNames(
          'z-20 relative flex flex-1 flex-col justify-center  mx-auto max-w-[1500px] sm:px-6 lg:px-8',
          withCustomerLogos ? 'min-h-[72vh] mt-10 mb-20' : 'min-h-full'
        )}
      >
        <div className='z-20 relative bg-neutral-6/[.05] backdrop-blur-lg shadow-[0_0_118px_0_rgba(0,0,0,0.1)] sm:mx-auto sm:w-full sm:max-w-[480px] rounded-xl'>
          <div className='px-6 py-12 sm:px-12'>
            <AuthLogo isDark={isDark} />
            <div className={'mt-8 mb-4'}>
              {props.header ? (
                <h2 className='text-center text-gray-700 text-xl font-bold leading-9 tracking-wide text-black dark:text-gray-100'>
                  {props.header}
                </h2>
              ) : null}
            </div>
            {props.children}
          </div>
        </div>
        <div className={'absolute z-10 top-1/3 right-0 w-1/3 max-w-[400px] hidden sm:block'}>
          <CreativesIllustartion />
        </div>
        <div className={'absolute z-10 top-1/3 left-0 w-1/3 max-w-[400px] hidden sm:block'}>
          <MarketersIllustartion />
        </div>
      </div>
      {withCustomerLogos ? (
        <div className={'w-full max-w-[1400px] mx-auto mb-10 px-2'}>
          <CustomerLogos />
        </div>
      ) : null}
    </div>
  );
}

const AuthLogo = (props) => {
  const { isDark } = props;
  const LogoImg = isDark ? LogoLight : Logo;

  return (
    <div className={'text-center relative'}>
      <div className='flex justify-center items-center gap-2 h-12'>
        <Image
          width={(48 / LogoImg.height) * LogoImg.width}
          height={LogoImg.height}
          src={LogoImg.src}
          alt='Your Company'
        />

        <BetaLabel />
      </div>
      <Anchor
        size={'xs'}
        href={'https://superside.com'}
        target={'_blank'}
        className={
          'text-gray-500 dark:text-gray-500 tracking-wide absolute right-1/2 translate-x-1/2 translate-y-3 bottom-0'
        }
      >
        by Superside
      </Anchor>
    </div>
  );
};

export const AuthLoading = (props) => (
  <AuthenticationLayout {...props}>
    <AuthLoadingMessage />
  </AuthenticationLayout>
);

export const AuthLoadingMessage = () => (
  <div className='flex items-center justify-center h-48'>
    <Spinner size={'large'} />
  </div>
);

export const AuthRedirecting = (props) => (
  <AuthenticationLayout {...props}>
    <AuthRedirectingMessage />
  </AuthenticationLayout>
);

export const AuthRedirectingMessage = (props) => (
  <div className={'flex flex-col justify-center items-center gap-y-2 p-2'}>
    <Spinner size={'medium'} />
    <span className={'text-md font-semibold'}>{props.msg || 'Redirecting...'}</span>
  </div>
);

function BetaLabel() {
  return (
    <div className='mt-1 text-[0.6rem] tracking-widest font-bold px-2 py-1 inline-block rounded-xl bg-neutral-3 dark:bg-gray-500'>
      BETA
    </div>
  );
}
