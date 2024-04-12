'use client';

import { ParentSize } from '@visx/responsive';
import React, { useContext } from 'react';
import { classNames } from '#/packages/ui/src/utils/classNames';

export const PageMain: React.FC<React.ComponentProps<'main'>> = (props) => (
  <main
    {...props}
    className={classNames(
      'flex min-h-full bg-white p-4 pb-24 lg:p-10 lg:pt-8 lg:pb-24',
      props?.className
    )}
  >
    <ParentSize>
      {(parent) => (
        <PageMainSizeContext.Provider value={{ width: parent.width }}>
          {props.children}
        </PageMainSizeContext.Provider>
      )}
    </ParentSize>
  </main>
);

export const PageMainSizeContext = React.createContext({ width: 0 });
export const usePageMainSize = () => useContext(PageMainSizeContext);
