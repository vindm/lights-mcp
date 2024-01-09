import React from 'react';
import type { TabPanelProps, TabProps, TabsProps, TabListProps } from 'react-aria-components';
import {
  Tabs as BaseTabs,
  TabList as BaseTabList,
  Tab as BaseTab,
  TabPanel as BaseTabPanel
} from 'react-aria-components';
import { classNames } from '../../utils/classNames';

export type { TabPanelProps, TabProps, TabsProps, TabListProps };

export const Tabs: React.FC<TabsProps> = (props) => {
  return <BaseTabs {...props} />;
};

export const TabList: React.FC<TabListProps> = (props) => {
  return (
    <BaseTabList
      {...props}
      className={classNames(
        'flex gap-x-2 items-center w-full',
        props.border ? 'border-b' : '',
        {
          'justify-start': props.align === 'start',
          'justify-center': props.align === 'center',
          'justify-end': props.align === 'end'
        },
        props.className
      )}
    />
  );
};

export const Tab: React.FC<TabProps> = (props) => {
  return (
    <BaseTab
      {...props}
      className={({ isSelected }) => `
        pt-2.5 pb-2.5 text-sm font-medium leading-6
        text-center cursor-default ring-black outline-none transition-colors focus-visible:ring-2
        border-b border-b-2
        ${
          isSelected
            ? 'border-primary-5'
            : 'border-transparent hover:bg-white/10 pressed:bg-white/10 cursor-pointer'
        }
      `}
    />
  );
};

export const TabPanel: React.FC<TabPanelProps> = (props) => {
  return <BaseTabPanel {...props} />;
};
