'use client';

import React from 'react';

export const PageHeader: React.FC<{
  title: React.ReactNode;
  actions?: React.ReactNode;
  subtitle?: React.ReactNode;
  children?: React.ReactNode;
}> = (props) => {
  return (
    <div>
      <div className={'flex flex-1 w-full items-end gap-x-6 justify-between mt-0 sm:mt-0 mb-4'}>
        {typeof props.title === 'string' ? (
          <PageHeaderTitle>{props.title}</PageHeaderTitle>
        ) : (
          props.title
        )}
        <div>{typeof props.actions === 'function' ? props.actions() : props.actions}</div>
      </div>
      <div className={'w-full sm:max-w-[75%] mb-6 sm:mb-8'}>
        {typeof props.subtitle === 'string' ? (
          <PageHeaderSubtitle>{props.subtitle}</PageHeaderSubtitle>
        ) : (
          props.subtitle
        )}
      </div>
      {props.children}
    </div>
  );
};

export const PageHeaderTitle = (props) => (
  <h1
    {...props}
    className='w-full bg-transparent font-bold leading-none tracking-tight text-black text-2xl md:text-3xl lg:text-4xl'
  />
);

export const PageHeaderSubtitle = (props) => (
  <p {...props} className='text-sm font-medium text-gray-600 leading-6' />
);
