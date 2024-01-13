import { ButtonProps } from './types';

export const getButtonTooltip = (props: Pick<ButtonProps, 'tip'> & { id: string }) => {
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
