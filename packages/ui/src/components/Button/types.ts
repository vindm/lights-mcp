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
