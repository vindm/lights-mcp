'use client';
import { Bars3Icon } from '@heroicons/react/20/solid';
import React, { useContext } from 'react';
import { Button, classNames } from '#/packages/ui';
import { LayoutContext } from './PageLayout/PageLayout';

export const PageHeader: React.FC<{
  title?: React.ReactNode;
  actions?: any;
  subtitle?: React.ReactNode;
  breadcrumbs?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  disableToggleSidebar?: boolean;
}> = (props) => {
  const { hiddenSidebar, toggleSidebar } = useContext(LayoutContext) || {};

  return (
    <div className={classNames(!props.subtitle && 'mb-6')}>
      {props.breadcrumbs ? (
        <div className='flex w-full items-center'>
          {hiddenSidebar && !props.disableToggleSidebar && (
            <Button
              onClick={() => toggleSidebar()}
              className='w-6 h-6 mr-1 -ml-1.5 pl-[3px] max-lg:hidden'
              iconProps={{ className: 'w-4 h-4' }}
              icon={Bars3Icon}
              color={'secondary'}
              weight={'ghost'}
              data-testid='toggle-sidebar-button'
            />
          )}
          {props.breadcrumbs}
        </div>
      ) : null}

      {props.title ? (
        <div
          className={classNames(
            'flex flex-1 w-full items-end gap-x-6 justify-between mt-2.5 mb-2',
            props.className
          )}
        >
          <div className='flex items-center w-full'>
            {!props.breadcrumbs
              ? hiddenSidebar &&
                !props.disableToggleSidebar && (
                  <Button
                    onClick={() => toggleSidebar()}
                    className='w-6 h-6 mr-2 -ml-8 pl-[3px] max-lg:hidden'
                    iconProps={{ className: 'w-4 h-4' }}
                    icon={Bars3Icon}
                    color={'secondary'}
                    weight={'ghost'}
                  />
                )
              : null}

            {typeof props.title === 'string' ? (
              <PageHeaderTitle>{props.title}</PageHeaderTitle>
            ) : (
              props.title
            )}
          </div>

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
