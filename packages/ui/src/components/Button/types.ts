import React, { ComponentType, SyntheticEvent } from 'react';
import { ForwardRef } from 'react-is';
import { ButtonProps as AriaButtonProps } from 'react-aria-components';
import { TooltipProps } from '#/packages/ui';

export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type ButtonColor = 'primary' | 'secondary' | 'tertiary' | 'callout' | 'neutral' | 'default';
export type ButtonWeight = 'solid' | 'outline' | 'ghost' | 'inline';
export type ButtonSide = 'left' | 'middle' | 'right';
export type ButtonJustify = 'start' | 'center' | 'end' | 'between';
export type ButtonTooltipProps = TooltipProps & { id?: string; content: React.ReactNode };

export interface ButtonProps extends AriaButtonProps {
  size?: ButtonSize;
  color?: ButtonColor;
  weight?: ButtonWeight;
  type?: 'button' | 'submit';
  isStatic?: boolean;
  isActive?: boolean;
  isLoading?: boolean;
  isDisabled?: boolean;
  component?: ComponentType<any>;
  gap?: number;
  href?: string;
  target?: string;
  side?: ButtonSide;
  plain?: boolean;
  noBorder?: boolean;
  wFull?: boolean;
  clickArea?: boolean;
  className?: string;
  flex?: boolean;
  justify?: ButtonJustify;
  tip?: string | ButtonTooltipProps;
  loader?: React.FC<any>;
  icon?: React.ReactNode | React.FC<any> | ForwardRef;
  iconProps?: { className?: string };
  onClick?: (e: SyntheticEvent) => void;
}
