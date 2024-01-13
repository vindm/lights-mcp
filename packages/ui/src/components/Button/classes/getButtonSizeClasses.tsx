import { classNames } from '#/packages/ui';
import { ButtonColor, ButtonSide, ButtonSize } from '../types';
import { getButtonPaddingClasses } from './getButtonPaddingClasses';

export const getButtonSizeClasses = (props: {
  size: ButtonSize;
  color?: ButtonColor;
  side?: ButtonSide;
  plain?: boolean;
  withIcon?: boolean;
  iconOnly?: boolean;
}) => {
  const { plain, size, color, side, withIcon, iconOnly } = props;

  if (plain) {
    return '';
  }

  return classNames(
    {
      'text-xs': size === 'xs' || size === 'sm' || size === 'md',
      'text-sm': size === 'lg' || size === 'xl'
    },
    {
      'h-7': size === 'xs' || size === 'sm',
      'h-8': size === 'md' || size === 'lg',
      'h-10': size === 'xl'
    },
    {
      'gap-x-1.5': size === 'xs',
      'gap-x-2': size === 'sm',
      'gap-x-2.5': size === 'md' || size === 'lg',
      'gap-x-3.5': size === 'xl'
    },
    {
      rounded: !side,
      'rounded-l': side === 'left',
      'rounded-r': side === 'right'
    },
    getButtonPaddingClasses({
      size,
      color,
      withIcon,
      iconOnly
    })
  );
};
