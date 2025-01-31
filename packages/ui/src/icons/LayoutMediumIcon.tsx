import React from 'react';
import { Icon, IconProps } from '../components/Icon';

const SectionsEqualIconSvg = (props: React.ComponentProps<'svg'>) => (
  <svg viewBox='0 0 22 22' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
    <rect x='3' y='3' width='16' height='16' rx='2' stroke='currentColor' strokeWidth='1.5'></rect>
    <path
      d='M3 11h16v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6Z'
      stroke='currentColor'
      strokeWidth='1.5'
    ></path>
  </svg>
);

export const LayoutMediumIcon = (props: IconProps['iconProps']) => (
  <Icon iconProps={props} icon={SectionsEqualIconSvg} />
);
