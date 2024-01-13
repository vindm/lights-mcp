import { ButtonTooltipProps } from './types';

export const getButtonTooltip = (props: { tip?: string | ButtonTooltipProps; id: string }) => {
  const { tip, id } = props;

  return tip
    ? {
        id,
        ...(typeof tip === 'string'
          ? {
              content: tip
            }
          : tip)
      }
    : null;
};
