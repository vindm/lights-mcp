/* eslint-disable no-irregular-whitespace */
'use client';

import Link from 'next/link';
import React from 'react';
import { FakeUI } from './FakeUI';

export interface AuthenticationLayoutProps {
  id?: string;
  header?: React.ReactNode;
  withTerms?: boolean;
  children: React.ReactNode;
}

export default function AuthenticationLayoutV3(props: AuthenticationLayoutProps) {
  const { withTerms } = props;

  return (
    <div id={props.id} className={'relative flex flex-col min-h-[100vh] bg-secondary-100'}>
      <FakeUI />

      <div
        className={
          'relative z-20 flex flex-1 flex-col w-full h-full md:flex-row sm:h-auto sm:justify-center sm:items-center min-h-full'
        }
      >
        <div className='w-full bg-white md:w-1/2 xl:w-[45%] max-w-[660px] flex items-center rounded-none md:rounded-lg'>
          <div className='w-full'>
            <div
              className={
                'max-sm:flex max-sm:flex-col max-sm:flex-1 z-20 relative sm:mx-auto sm:w-full transition-all duration-1000'
              }
            >
              <div
                className={
                  'max-sm:flex max-sm:flex-col max-sm:flex-1 max-sm:h-full px-5 md:px-8 py-12 pb-0 lg:px-12'
                }
              >
                <div className={'mb-4 md:mb-8'}>
                  {typeof props.header === 'string' ? (
                    <h2 className='text-gray-800 text-4xl font-semibold leading-9'>
                      {props.header}
                    </h2>
                  ) : (
                    props.header
                  )}
                </div>
                {props.children}
              </div>
            </div>

            {withTerms ? <Terms /> : null}
          </div>
        </div>
      </div>
    </div>
  );
}

const Terms = () => (
  <p className={'text-center text-xs text-gray-400 m-8 mx-10'}>
    By continuing, you agree to our{' '}
    <Link
      target={'_blank'}
      href={'https://www.superads.ai/terms-of-use'}
      className={'text-gray-500 whitespace-nowrap'}
    >
      Terms of Use
    </Link>{' '}
    and{' '}
    <Link
      target={'_blank'}
      href={'https://www.superads.ai/privacy'}
      className={'text-gray-500 whitespace-nowrap'}
    >
      Privacy Policy
    </Link>
    .
  </p>
);
