import React from 'react';
import { Icon, IconProps } from '../components/Icon';

const LayoutBottomIconSvg = (props: React.ComponentProps<'svg'>) => (
  <svg viewBox='0 0 22 22' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
    <rect x='3' y='3' width='16' height='16' rx='2' stroke='currentColor' strokeWidth='1.5'></rect>
    <path
      d='M3 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2H3V5Z'
      stroke='currentColor'
      strokeWidth='1.5'
    ></path>
  </svg>
);
export const LayoutBottomIcon = (props: IconProps['iconProps']) => (
  <Icon iconProps={props} icon={LayoutBottomIconSvg} />
);
