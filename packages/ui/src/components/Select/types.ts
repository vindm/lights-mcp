import React from 'react';
import type { ButtonProps } from '../Button';

export type SelectOption = {
  value: string | number;
  imgSrc?: string | React.FC<{ className?: string }>;
  label: React.ReactNode;
  disabled?: boolean;
  tooltip?: string;
  group?: string;
  buttonProps?: Partial<ButtonProps>;
};
