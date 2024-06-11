import React from 'react';
import { IMenuItem } from '#/packages/ui';
import type { ButtonProps } from '../Button';

export type SelectOption = IMenuItem & {
  value: string | number;
  imgSrc?: string | React.FC<{ className?: string }>;
};
