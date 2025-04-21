import React from 'react';
import { Icon, IconProps } from '../components/Icon';

const MaximizeIconSvg = (props: React.ComponentProps<'svg'>) => (
  <svg xmlns='http://www.w3.org/2000/svg' fill='currentColor' viewBox='0 0 32 32' {...props}>
    <path
      d='M20 7a1 1 0 1 1 0-2h6a1 1 0 0 1 1 1v6a1 1 0 1 1-2 0V8.414l-5.293 5.293a1 1 0 0 1-1.414-1.414L23.586 7H20Zm-7.707 11.293a1 1 0 0 1 1.414 1.414L8.414 25H12a1 1 0 1 1 0 2H6a1 1 0 0 1-1-1v-6a1 1 0 1 1 2 0v3.586l5.293-5.293Z'
      fillRule='evenodd'
      clipRule='evenodd'
    ></path>
  </svg>
);

export const MaximizeIcon = (props: IconProps['iconProps']) => (
  <Icon iconProps={props} icon={MaximizeIconSvg} />
);
