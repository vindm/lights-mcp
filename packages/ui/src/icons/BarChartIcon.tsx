import React from 'react';
import { Icon, IconProps } from '../components/Icon';

export const BarChartIconSvg = (props: IconProps) => (
  <svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 22 22' {...props}>
    <path
      fill='currentColor'
      strokeWidth={3}
      fillRule='evenodd'
      d='M3.75 3a.75.75 0 0 0-1.5 0v14.22a2.53 2.53 0 0 0 2.53 2.53H19a.75.75 0 0 0 0-1.5H4.78a1.03 1.03 0 0 1-1.03-1.03V3Zm4 3a.75.75 0 0 0-1.5 0v9a.75.75 0 0 0 1.5 0V6ZM11 2.25a.75.75 0 0 1 .75.75v12a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75ZM15.75 11a.75.75 0 0 0-1.5 0v4a.75.75 0 0 0 1.5 0v-4Z'
      clipRule='evenodd'
    ></path>
  </svg>
);

export const BarChartIcon = (props: IconProps['iconProps']) => (
  <Icon iconProps={props} icon={BarChartIconSvg} />
);
