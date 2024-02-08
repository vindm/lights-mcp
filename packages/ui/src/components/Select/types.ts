import React from 'react';

export type SelectOption = {
  value: string | number;
  imgSrc?: string | React.FC<{ className?: string }>;
  label: React.ReactNode;
  disabled?: boolean;
  tooltip?: string;
};
