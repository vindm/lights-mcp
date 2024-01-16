import { ButtonTooltipProps } from './types';
import React, { isValidElement, ReactElement } from 'react';

export const getButtonTooltip = (props: {
  tip?: ReactElement | ButtonTooltipProps;
  id: string;
}) => {
  const { tip, id } = props;

  return tip
    ? {
        id,
        ...(isValidElement(tip) ? { content: tip } : tip)
      }
    : null;
};
