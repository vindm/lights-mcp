'use client';
import React from 'react';
import { classNames } from '#/packages/ui';

export const PageHeader: React.FC<{
  title: React.ReactNode;
  actions?: React.ReactNode;
  subtitle?: React.ReactNode;
  breadcrumbs?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}> = (props) => {
  return (
    <div>
      {props.breadcrumbs}
      <div
        className={classNames(
          'flex flex-1 w-full items-end gap-x-6 justify-between mt-2.5 mb-2',
          props.className
        )}
      >
        {typeof props.title === 'string' ? (
          <PageHeaderTitle>{props.title || 'Untitled'}</PageHeaderTitle>
        ) : (
          props.title
        )}
        <div>{typeof props.actions === 'function' ? props.actions() : props.actions}</div>
      </div>
      {props.subtitle ? (
        <div className={'w-full sm:max-w-[75%] mb-6 sm:mb-7'}>
          {!props.subtitle || typeof props.subtitle === 'string' ? (
            <PageHeaderSubtitle>{props.subtitle}</PageHeaderSubtitle>
          ) : (
            props.subtitle
          )}
        </div>
      ) : (
        <div className={'w-full sm:max-w-[75%] pb-3'} />
      )}
      {props.children}
    </div>
  );
};

export const PageHeaderTitle = (props) => (
  <h1
    {...props}
    className='w-full bg-transparent font-bold leading-none tracking-tight text-black text-2xl md:text-3xl'
  />
);

export const PageHeaderSubtitle = (props) => (
  <p {...props} className='text-sm font-medium text-gray-500 leading-6' />
);
