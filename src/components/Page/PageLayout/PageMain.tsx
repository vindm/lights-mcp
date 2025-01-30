'use client';

import { ParentSize } from '@visx/responsive';
import React from 'react';
import { classNames } from '#/packages/ui/src/utils/classNames';

export const PageMain: React.FC<React.ComponentProps<'main'>> = (props) => (
  <main
    {...props}
    className={classNames(
      'flex flex-col min-h-full bg-white p-4 lg:px-10 lg:pt-4 pb-24 relative',
      'overflow-hidden',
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
  </main>
);

export const PageMainSizeContext = React.createContext({ width: 0 });
