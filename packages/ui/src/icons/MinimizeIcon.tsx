import React from 'react';
import { Icon, IconProps } from '../components/Icon';

const MinimizeIconSvg = (props: React.ComponentProps<'svg'>) => (
  <svg xmlns='http://www.w3.org/2000/svg' fill='currentColor' viewBox='0 0 32 32' {...props}>
    <path
      d='M25.293 5.293a1 1 0 1 1 1.414 1.414L21.414 12H25a1 1 0 1 1 0 2h-6a1 1 0 0 1-1-1V7a1 1 0 1 1 2 0v3.586l5.293-5.293ZM6 19a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v6a1 1 0 1 1-2 0v-3.586l-5.293 5.293a1 1 0 0 1-1.414-1.414L10.586 20H7a1 1 0 0 1-1-1Z'
      fillRule='evenodd'
      clipRule='evenodd'
    ></path>
  </svg>
);

export const MinimizeIcon = (props: IconProps['iconProps']) => (
  <Icon iconProps={props} icon={MinimizeIconSvg} />
);
