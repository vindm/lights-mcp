'use client';
import Logo from '../../assets/logo.svg';
/*
  This example requires some changes to your config:

  ```
  // tailwind.config.js
  module.exports = {
    // ...
    plugins: [
      // ...
      require('@tailwindcss/forms'),
    ],
  }
  ```
*/

import backImg from './Abstraction.png';
import Spinner from '#/src/components/Spinner';
import React from 'react';

export default function AuthenticationLayout(props) {
  return (
    <div className={`flex items-center justify-center h-screen bg-neutral-1`}>
      <div className='z-10 relative flex min-h-full flex-1 flex-col justify-center sm:px-6 lg:px-8'>
        <div className={'absolute bottom-0 left-1/2 -translate-x-[120%]'}>
          <img src={backImg.src} width={backImg.width} height={backImg.height} />
        </div>
        <div className='bg-neutral-6/[.05] backdrop-blur-lg shadow-[0_0_118px_0_rgba(0,0,0,0.06)] mt-10 sm:mx-auto sm:w-full sm:max-w-[480px] rounded-xl'>
          <div className='px-6 py-12 sm:px-12 '>
            <span className='flex justify-center items-center gap-1'>
              <img className='h-12 w-auto' src={Logo.src} alt='Your Company' />
              <BetaLabel />
            </span>
            <h2 className='mt-12 mb-2 text-left text-2xl font-bold leading-9 tracking-tight text-black'>
              {props.header}
            </h2>
            {props.children}
          </div>
        </div>
      </div>
    </div>
  );
}

export const AuthLoading = () => (
  <AuthenticationLayout>
    <div className='flex items-center justify-center h-48'>
      <Spinner size={'large'} />
    </div>
  </AuthenticationLayout>
);

function BetaLabel() {
  return (
    <div className='text-[0.6rem] tracking-widest font-bold px-2 py-1 inline-block rounded-xl bg-neutral-3'>
      BETA
    </div>
  );
}
