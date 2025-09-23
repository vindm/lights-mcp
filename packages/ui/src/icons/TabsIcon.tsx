import React from 'react';
import { Icon, IconProps } from '../components/Icon';

export const TabsIconSvg = (svgProps: React.ComponentProps<'svg'>) => (
  <svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' {...svgProps}>
    <path
      d='M18.5 8C19.0858 8 20 8 20 8L21.5 16H17.5M13.5 16H2.5L4 8H12L13.5 16ZM13.5 16H17.5M14.5 8H16L17.5 16'
      stroke='currentColor'
      strokeWidth='1.64'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
);

export const TabsIcon = (props: IconProps['iconProps']) => (
  <Icon icon={TabsIconSvg} iconProps={props} />
);
