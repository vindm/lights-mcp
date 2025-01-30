import * as React from 'react';
import { IconProps } from '../components/Icon';

export const ExclamationPhosphorIcon = (props: IconProps['iconProps']) => (
  <svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 16 16' {...props}>
    <path
      fill='currentColor'
      d='M8 4.5a.5.5 0 0 1 .5.5v3.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5M8.75 10.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0'
    ></path>
    <path
      fill='currentColor'
      fillRule='evenodd'
      d='M1.5 8a6.5 6.5 0 1 1 13 0 6.5 6.5 0 0 1-13 0M8 2.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11'
      clipRule='evenodd'
    ></path>
  </svg>
);
