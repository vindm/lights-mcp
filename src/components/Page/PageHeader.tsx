'use client';
import React from 'react';
import { classNames } from '#/packages/ui';

export const PageHeader: React.FC<{
  title?: React.ReactNode;
  actions?: any;
  subtitle?: React.ReactNode;
  breadcrumbs?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}> = (props) => {
  return (
    <div>
      {props.breadcrumbs}
      {props.title ? (
        <div
          className={classNames(
            'flex flex-1 w-full items-end gap-x-6 justify-between mt-2.5 mb-2',
            props.className
          )}
        >
          {typeof props.title === 'string' ? (
            <PageHeaderTitle>{props.title}</PageHeaderTitle>
          ) : (
            props.title
          )}
          <div>{typeof props.actions === 'function' ? props.actions() : props.actions}</div>
        </div>
      ) : null}
      {props.subtitle ? (
        <div className={'w-full sm:max-w-[75%] mb-6 sm:mb-7'}>
          {!props.subtitle || typeof props.subtitle === 'string' ? (
            <PageHeaderSubtitle>{props.subtitle}</PageHeaderSubtitle>
          ) : (
            props.subtitle
          )}
        </div>
      ) : props.title ? (
        <div className={'w-full sm:max-w-[75%] pb-3'} />
      ) : null}
      {props.children}
    </div>
  );
};

export const PageHeaderTitle: React.FC<
  React.DetailedHTMLProps<React.HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement>
> = (props) => (
  <h1
    {...props}
    className={classNames(
      'w-full bg-transparent font-medium leading-10 tracking-wide text-dark-950 text-2xl md:text-3xl',
      props.className
    )}
  />
);

export const PageHeaderSubtitle: React.FC<
  React.DetailedHTMLProps<React.HTMLAttributes<HTMLParagraphElement>, HTMLParagraphElement>
> = (props) => (
  <p {...props} className={classNames('text-sm text-dark-900 leading-6', props.className)} />
);
