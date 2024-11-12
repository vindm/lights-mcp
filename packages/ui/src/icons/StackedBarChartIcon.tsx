import React from 'react';
import { Icon, IconProps } from '../components/Icon';

export const StackedBarChartIconSvg = (props: React.ComponentProps<'svg'>) => (
  <svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 22 22' {...props}>
    <path
      strokeWidth={'2'}
      fill='currentColor'
      fillRule='evenodd'
      d='M3 2.25a.75.75 0 0 1 .75.75v14.22a1.03 1.03 0 0 0 1.03 1.03H19a.75.75 0 0 1 0 1.5H4.78a2.53 2.53 0 0 1-2.53-2.53V3A.75.75 0 0 1 3 2.25Zm4 7a.75.75 0 0 1 .75.75v5a.75.75 0 0 1-1.5 0v-5A.75.75 0 0 1 7 9.25ZM7.75 6a.75.75 0 0 0-1.5 0v1a.75.75 0 0 0 1.5 0V6ZM11 8.25a.75.75 0 0 1 .75.75v6a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75ZM11.75 3a.75.75 0 0 0-1.5 0v3a.75.75 0 0 0 1.5 0V3ZM15 13.25a.75.75 0 0 1 .75.75v1a.75.75 0 0 1-1.5 0v-1a.75.75 0 0 1 .75-.75ZM15.75 8a.75.75 0 0 0-1.5 0v3a.75.75 0 0 0 1.5 0V8Z'
      clipRule='evenodd'
    ></path>
  </svg>
);

export const StackedBarChartIcon = (props: IconProps['iconProps']) => (
  <Icon iconProps={props} icon={StackedBarChartIconSvg} />
);
