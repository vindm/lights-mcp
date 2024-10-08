'use client';

import { ParentSize } from '@visx/responsive';
import React from 'react';
import { classNames } from '#/packages/ui/src/utils/classNames';
import { CreatedWithSuperAds } from '#/src/components/Page/PageLayout/CreatedWithSuperAds';

export const PageMain: React.FC<
  React.ComponentProps<'main'> & {
    withCreatedBy?: boolean;
  }
> = (props) => (
  <main
    {...props}
    className={classNames(
      'flex flex-col min-h-full bg-white p-4 lg:px-10 lg:pt-4',
      props.withCreatedBy ? '' : 'pb-24',
      props?.className
    )}
  >
    <ParentSize className={'flex-1'}>
      {(parent) => (
        <PageMainSizeContext.Provider value={{ width: parent.width }}>
          {props.children}
        </PageMainSizeContext.Provider>
      )}
    </ParentSize>
    {props.withCreatedBy ? <CreatedWithSuperAds className={'h-20'} /> : null}
  </main>
);

export const PageMainSizeContext = React.createContext({ width: 0 });
