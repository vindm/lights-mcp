import { classNames } from '#/packages/ui';
import { ButtonColor, ButtonSize } from '../types';

export function getButtonPaddingClasses(props: {
  size?: ButtonSize;
  color?: ButtonColor;
  withIcon?: boolean;
  iconOnly?: boolean;
}) {
  const { size = 'sm', color, withIcon, iconOnly } = props;

  const needIncreasePadding =
    withIcon && !iconOnly && (color === 'primary' || color === 'secondary');

  let pl;
  let pr;

  if (size == 'xs') {
    pl = 'pl-2';
    pr = 'pr-2';
  } else if (size == 'sm') {
    pl = iconOnly ? 'pl-1.5' : 'pl-2.5';
    pr = iconOnly ? 'pr-1.5' : 'pr-2.5';
  } else if (size == 'md') {
    pl = iconOnly ? 'pl-2' : 'pl-3';
    pr = iconOnly ? 'pr-2' : needIncreasePadding ? 'pr-4' : 'pr-3';
  } else if (size == 'lg') {
    pl = iconOnly ? 'pl-2' : 'pl-3';
    pr = iconOnly ? 'pr-2' : needIncreasePadding ? 'pr-4' : 'pr-3';
  } else if (size == 'xl') {
    pl = iconOnly ? 'pl-3' : 'pl-4';
    pr = iconOnly ? 'pr-3' : needIncreasePadding ? 'pr-5' : 'pr-4';
  }

  return classNames(pl, pr);
}
