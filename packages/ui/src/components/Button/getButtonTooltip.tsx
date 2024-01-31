import { ButtonTooltipProps } from './types';
import React from 'react';

export const getButtonTooltip = (props: {
  tip?: React.ReactNode | ButtonTooltipProps;
  id: string;
}) => {
  const { tip, id } = props;

  return tip
    ? {
        id,
        ...((typeof tip === 'object' && tip?.content
          ? tip
          : { content: tip }) as ButtonTooltipProps)
      }
    : null;
};
