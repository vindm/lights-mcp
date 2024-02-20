import React, { useId } from 'react';
import { TooltipProps } from '#/packages/ui';

export type TooltipConfigProps = TooltipProps & { id?: string; content: React.ReactNode };

export const getToolTip = (props: { tip?: React.ReactNode | TooltipConfigProps; id: string }) => {
  const { tip, id } = props;

  return tip
    ? {
        id,
        ...((typeof tip === 'object' && tip?.content
          ? tip
          : { content: tip }) as TooltipConfigProps)
      }
    : null;
};

export const useToolTip = (tip) => {
  const id = useId();
  const tooltip = getToolTip({ tip, id });

  return tooltip;
};
