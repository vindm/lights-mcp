'use client';
import React from 'react';
import Image from 'next/image';
import { Spinner } from '#/packages/ui';
import Logo from '../../assets/logo.svg';
import backImg from './Abstraction.png';

export default function AuthenticationLayout(props) {
  return (
    <div className={`flex items-center justify-center h-screen bg-neutral-1`} id={props.id}>
      <div className='z-10 relative flex min-h-full flex-1 flex-col justify-center sm:px-6 lg:px-8'>
        <div className={'absolute bottom-0 left-1/2 -translate-x-[120%]'}>
          <Image
            src={backImg.src}
            width={backImg.width}
            height={backImg.height}
            alt='Illustartion'
          />
        </div>
        <div className='bg-neutral-6/[.05] backdrop-blur-lg shadow-[0_0_118px_0_rgba(0,0,0,0.06)] mt-10 sm:mx-auto sm:w-full sm:max-w-[480px] rounded-xl'>
          <div className='px-6 py-12 sm:px-12'>
            <div className='flex justify-center items-center gap-1 h-12'>
              <Image
                width={(48 / Logo.height) * Logo.width}
                height={Logo.height}
                src={Logo.src}
                alt='Your Company'
              />
              <BetaLabel />
            </div>
            <div className={'mt-2 mb-4'}>
              {props.header ? (
                <h2 className='text-center text-gray-700 text-xl font-bold leading-9 tracking-tight text-black'>
                  {props.header}
                </h2>
              ) : null}
            </div>
            {props.children}
          </div>
        </div>
      </div>
    </div>
  );
}

export const AuthLoading = () => (
  <AuthenticationLayout>
    <AuthLoadingMessage />
  </AuthenticationLayout>
);

export const AuthLoadingMessage = () => (
  <div className='flex items-center justify-center h-48'>
    <Spinner size={'large'} />
  </div>
);

export const AuthRedirecting = () => (
  <AuthenticationLayout>
    <AuthRedirectingMessage />
  </AuthenticationLayout>
);

export const AuthRedirectingMessage = () => (
  <div className={'flex flex-col justify-center items-center gap-y-2 p-2'}>
    <Spinner size={'medium'} />
    <span className={'text-md font-semibold'}>Redirecting...</span>
  </div>
);

function BetaLabel() {
  return (
    <div className='text-[0.6rem] tracking-widest font-bold px-2 py-1 inline-block rounded-xl bg-neutral-3'>
      BETA
    </div>
  );
}
