'use client';
import { useFlags } from '@unleash/nextjs';
import React, { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Loader, classNames } from '#/packages/ui';
import { useAnalytics } from '#/src/app/analytics';
import { Logo } from '#/src/components/Page/Logo/Logo';
import { CreativesIllustartion } from './CreativesIllustartion';
import { CustomerLogos } from './CustomerLogos';
import { MarketersIllustartion } from './MarketersIllustartion';
import starsSvg from './stars.svg';

export interface AuthenticationLayoutProps {
  from?: string;
  header?: React.ReactNode;
  withCustomerLogos?: boolean;
  isModal?: boolean;
  children: React.ReactNode;
}

export default function AuthenticationLayout(props: AuthenticationLayoutProps) {
  const { from, withCustomerLogos, isModal } = props;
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
        isModal ? 'h-screen overflow-hidden' : '',
        'text-black dark:text-gray-100'
      )}
    >
      <StarsBackground />
      <div
        ref={ref}
        className={classNames(
          'relative z-20 flex flex-1 flex-col w-full h-full sm:h-auto sm:justify-center mx-auto max-w-[1500px] sm:px-6 lg:px-8',
          withCustomerLogos && showLogos ? 'min-h-[77vh] pb-10' : 'min-h-full',
          withCustomerLogos && showLogos ? '' : isDark ? 'bg-neutral-1' : 'bg-neutral-6/[.05]'
        )}
      >
        <div
          className={classNames(
            'max-sm:flex max-sm:flex-col max-sm:flex-1 z-20 relative backdrop-blur-lg sm:mx-auto sm:w-full sm:max-w-[480px] sm:rounded-xl',
            'transition-all duration-1000',
            ready ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]',
            isDark ? 'bg-neutral-1' : 'bg-neutral-6/[.05]',
            isModal ? 'max-sm:h-full' : '',
            withCustomerLogos && showLogos
              ? isDark
                ? 'shadow-[0_0_18px_0_rgba(255,255,255,0.01)]'
                : 'shadow-[0_0_118px_0_rgba(0,0,0,0.1)]'
              : isDark
                ? 'sm:shadow-[0_0_18px_0_rgba(255,255,255,0.01)]'
                : 'sm:shadow-[0_0_118px_0_rgba(0,0,0,0.1)]'
          )}
        >
          <div className='max-sm:flex max-sm:flex-col max-sm:flex-1 max-sm:h-full px-6 py-12 sm:px-12'>
            <Logo />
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
        <div className={'absolute z-10 top-[25vh] right-0 w-1/3 max-w-[400px] max-sm:hidden'}>
          <CreativesIllustartion />
        </div>
        <div className={'absolute z-10 top-[25vh] left-0 w-1/3 max-w-[400px] max-sm:hidden'}>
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

const StarsBackground = () => (
  <div
    className={`fixed z-10 top-0 left-0 inset-0 max-sm:hidden`}
    style={{
      backgroundImage: `url(${starsSvg.src})`,
      backgroundSize: 'cover',
      backgroundRepeat: 'repeat-y'
    }}
  />
);
