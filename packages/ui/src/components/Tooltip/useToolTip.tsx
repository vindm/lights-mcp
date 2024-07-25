import React, { useId } from 'react';
import { TooltipProps } from './Tooltip';

export type TooltipConfigProps = TooltipProps & { id?: string; content: React.ReactNode };

export const composeTooltipRenderProps = (props: {
  id: string;
  tip?: React.ReactNode | React.ReactNode[] | Partial<TooltipConfigProps>;
  tipProps?: Partial<TooltipConfigProps>;
}): TooltipConfigProps | null => {
  const { tip, tipProps, id } = props;

  return tip
    ? {
        id,
        ...(typeof tip === 'object' && tip?.content
          ? tip
          : ({
              content: Array.isArray(tip) ? (
                <>
                  {tip.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </>
              ) : (
                tip
              )
            } as TooltipConfigProps)),
        ...(tipProps || {})
      }
    : null;
};

export const useToolTip = (
  tip: React.ReactNode | Partial<TooltipConfigProps>,
  tipProps?: Partial<TooltipConfigProps>
) => {
  const id = useId();
  const tooltip = composeTooltipRenderProps({ id, tip, tipProps });

  return tooltip;
};
