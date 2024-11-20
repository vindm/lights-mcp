import React from 'react';
import { TooltipProps } from '../Tooltip';

export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type ButtonColor =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'callout'
  | 'neutral'
  | 'destructive'
  | 'constructive'
  | 'white'
  | 'default';
export type ButtonWeight = 'solid' | 'outline' | 'ghost' | 'inline';
export type ButtonSide = 'left' | 'middle' | 'right';
export type ButtonJustify = 'start' | 'center' | 'end' | 'between';

export type ControlTooltipProps = TooltipProps & { id?: string; content: React.ReactNode };
