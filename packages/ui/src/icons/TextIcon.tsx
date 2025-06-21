import React from 'react';
import { Icon, IconProps } from '../components/Icon';

export const TextIconSvg = (svgProps: React.ComponentProps<'svg'>) => (
  <svg data-name='Layer 1' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 22 22' {...svgProps}>
    <path
      fillRule='evenodd'
      clipRule='evenodd'
      d='M3 4.72727C3 4.32561 3.32561 4 3.72727 4H18.2727C18.6744 4 19 4.32561 19 4.72727V7.63636C19 8.03803 18.6744 8.36364 18.2727 8.36364C17.8711 8.36364 17.5455 8.03803 17.5455 7.63636V5.45455H11.7273V17.0909H13.9091C14.3108 17.0909 14.6364 17.4165 14.6364 17.8182C14.6364 18.2198 14.3108 18.5455 13.9091 18.5455H8.09091C7.68925 18.5455 7.36364 18.2198 7.36364 17.8182C7.36364 17.4165 7.68925 17.0909 8.09091 17.0909H10.2727V5.45455H4.45455V7.63636C4.45455 8.03803 4.12893 8.36364 3.72727 8.36364C3.32561 8.36364 3 8.03803 3 7.63636V4.72727Z'
      fill='currentColor'
    />
  </svg>
);

export const TextIcon = (props: IconProps['iconProps']) => (
  <Icon icon={TextIconSvg} iconProps={props} />
);
