'use client';
import { useFlags } from '@unleash/nextjs';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Loader, Spinner, classNames } from '#/packages/ui';
import { useAnalytics } from '#/src/app/analytics';
import { Anchor } from '#/src/components/NavAnchor';
import { CreativesIllustartion } from './CreativesIllustartion';
import { CustomerLogos } from './CustomerLogos';
import { MarketersIllustartion } from './MarketersIllustartion';
import starsImg from './stars.svg';
import Logo from '../../assets/logo.svg';
import LogoLight from '../../assets/logo_light.svg';

export interface AuthenticationLayoutProps {
  from?: string;
  header?: React.ReactNode;
  withCustomerLogos?: boolean;
  children: React.ReactNode;
}

export default function AuthenticationLayout(props: AuthenticationLayoutProps) {
  const { from, withCustomerLogos } = props;
  const isDark = from === 'lp';

  const { trackExperiment } = useAnalytics();
  const { ref, entry } = useInView({
    threshold: [0.8, 0.9, 1]
  });

  const [showLogos, setShowLogos] = useState<boolean | undefined>(undefined);

  const showLogosFlag = useFlags().find(
    (flag) => flag.name === 'superads.auth.logos.grid'
  )?.enabled;

  const ready = !withCustomerLogos || typeof showLogos !== 'undefined';

  useEffect(() => {
    setShowLogos((prev) => prev ?? showLogosFlag);
  }, [showLogosFlag]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setShowLogos((prev) => prev ?? false);
    }, 1500);

    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (withCustomerLogos && typeof showLogos !== 'undefined') {
      trackExperiment('auth.customers-logo.show', showLogos);
    }
  }, [showLogos]);

  return (
    <div
      id={props.id}
      className={classNames(
        'relative flex flex-col min-h-[100vh] sm:pt-10 pb-4',
        isDark ? 'bg-[#0b1926]' : 'bg-neutral-1',
        'text-black dark:text-gray-100'
      )}
    >
      <StarsBackground />
      <div
        ref={ref}
        className={classNames(
          'relative z-20 w-full flex flex-1 flex-col justify-center mx-auto max-w-[1500px] sm:px-6 lg:px-8',
          withCustomerLogos && showLogos ? 'min-h-[77vh] pb-10' : 'min-h-full',
          withCustomerLogos && showLogos ? '' : isDark ? 'bg-neutral-1' : 'bg-neutral-6/[.05]'
        )}
      >
        <div
          className={classNames(
            'z-20 relative  backdrop-blur-lg sm:mx-auto sm:w-full sm:max-w-[480px] sm:rounded-xl',
            'transition-all duration-1000',
            ready ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]',
            isDark ? 'bg-neutral-1' : 'bg-neutral-6/[.05]',
            withCustomerLogos && showLogos
              ? isDark
                ? 'shadow-[0_0_18px_0_rgba(255,255,255,0.01)]'
                : 'shadow-[0_0_118px_0_rgba(0,0,0,0.1)]'
              : isDark
                ? 'sm:shadow-[0_0_18px_0_rgba(255,255,255,0.01)]'
                : 'sm:shadow-[0_0_118px_0_rgba(0,0,0,0.1)]'
          )}
        >
          <div className='px-6 py-12 sm:px-12'>
            <AuthLogo />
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
        {ready ? null : (
          <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
            <Loader size={'large'} className={'absolute'} />
          </div>
        )}
        <div className={'absolute z-10 top-[25vh] right-0 w-1/3 max-w-[400px] hidden sm:block'}>
          <CreativesIllustartion />
        </div>
        <div className={'absolute z-10 top-[25vh] left-0 w-1/3 max-w-[400px] hidden sm:block'}>
          <MarketersIllustartion />
        </div>
      </div>

      {withCustomerLogos && showLogos ? (
        <div
          className={classNames('w-full max-w-[1400px] mx-auto px-6 relative z-20 mt-8', {
            dark: isDark
          })}
        >
          <CustomerLogos opacity={(entry?.intersectionRatio || 1) <= 0.96 ? 1 : 0.75} />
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

export const AuthLoading: React.FC<Omit<AuthenticationLayoutProps, 'children'>> = (props) => (
  <AuthenticationLayout {...props}>
    <AuthLoadingMessage />
  </AuthenticationLayout>
);

export const AuthLoadingMessage = () => (
  <div className='flex items-center justify-center h-48'>
    <Spinner size={'large'} />
  </div>
);

export const AuthRedirecting: React.FC<
  Omit<AuthenticationLayoutProps, 'children'> & { msg?: string }
> = (props) => (
  <AuthenticationLayout {...props}>
    <AuthRedirectingMessage msg={props.msg} />
  </AuthenticationLayout>
);

export const AuthRedirectingMessage: React.FC<{ msg?: React.ReactNode }> = (props) => (
  <div className={'flex flex-col justify-center items-center gap-y-2 p-2'}>
    <Spinner size={'medium'} />
    <span className={'text-md font-semibold'}>{props.msg || 'Redirecting...'}</span>
  </div>
);

const BetaLabel = () => (
  <div className='mt-1 text-[0.6rem] tracking-widest font-bold px-2 py-1 inline-block rounded-xl bg-neutral-3 dark:bg-gray-500'>
    BETA
  </div>
);

const StarsBackground = () => (
  <div
    className={`fixed z-10 top-0 left-0 inset-0`}
    style={{
      backgroundImage: `url(${starsImg.src})`,
      backgroundSize: 'cover',
      backgroundRepeat: 'repeat-y'
    }}
  />
);
