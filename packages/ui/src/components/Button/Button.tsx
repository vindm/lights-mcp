'use client';
import React, { ComponentType, ForwardedRef, SyntheticEvent, useId } from 'react';
import { ForwardRef, isValidElementType } from 'react-is';
import { Button as AriaButton, ButtonProps as AriaButtonProps } from 'react-aria-components';
import { classNames } from '../../utils/classNames';
import { Tooltip, TooltipProps } from '../Tooltip';
import { ButtonLoader } from './ButtonLoader';

type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type ButtonWeight = 'solid' | 'outline' | 'ghost' | 'inline';
type ButtonColor = 'primary' | 'secondary' | 'tertiary' | 'callout' | 'neutral' | 'default';

type ButtonTooltipProps = TooltipProps & { id?: string; content: React.ReactNode };

export interface ButtonProps extends AriaButtonProps {
  size?: ButtonSize;
  weight?: ButtonWeight;
  isStatic?: boolean;
  isActive?: boolean;
  isLoading?: boolean;
  isDisabled?: boolean;
  component?: ComponentType<any>;
  justify?: 'start' | 'center' | 'end' | 'between';
  gap?: number;
  href?: string;
  target?: string;
  color?: ButtonColor;
  type?: 'button' | 'submit';
  side?: 'left' | 'middle' | 'right';
  plain?: boolean;
  noBorder?: boolean;
  wFull?: boolean;
  clickArea?: boolean;
  className?: string;
  flex?: boolean;
  tip?: string | ButtonTooltipProps;
  icon?: React.ReactNode | React.FC<any> | ForwardRef;
  loader?: React.FC<any>;
  iconProps?: { className?: string };
  onClick?: (e: SyntheticEvent) => void;
}

function getButtonSizeClasses(props: {
  size?: ButtonSize;
  color?: ButtonColor;
  withIcon: boolean;
  iconOnly?: boolean;
  gap?: number;
}) {
  const { size = 'sm', color, withIcon, iconOnly } = props;

  const needGap = Boolean(withIcon);
  const needIncreasePadding = Boolean(withIcon) && color === 'primary';

  let h;
  let pl;
  let pr;
  let gap;
  let text = 'text-xs';

  if (size == 'xs') {
    h = 'h-7';
    pl = 'pl-2';
    pr = 'pr-2';
    gap = 'gap-x-1.5';
  } else if (size == 'sm') {
    h = 'h-7';
    pl = 'pl-2.5';
    pr = 'pr-2.5';
    gap = 'gap-x-2';
  } else if (size == 'md') {
    h = 'h-8';
    pl = iconOnly ? 'pl-2' : 'pl-3';
    pr = iconOnly ? 'pr-2' : needIncreasePadding ? 'pr-4' : 'pr-3';
    gap = 'gap-x-2.5';
  } else if (size == 'lg') {
    h = 'h-8';
    pl = iconOnly ? 'pl-2' : 'pl-3';
    pr = iconOnly ? 'pl-2' : needIncreasePadding ? 'pr-4' : 'pr-3';
    gap = 'gap-x-2.5';
    text = 'text-sm';
  } else if (size == 'xl') {
    h = 'h-10';
    pl = iconOnly ? 'pl-3' : 'pl-4';
    pr = iconOnly ? 'pl-3' : needIncreasePadding ? 'pr-5' : 'pr-4';
    gap = 'gap-x-3.5';
    text = 'text-sm';
  }

  return classNames(h, pl, pr, needGap ? gap : props.gap && `gap-${props.gap}`, text);
}

function getButtonColorClasses(props: {
  color?: ButtonColor;
  weight?: ButtonWeight;
  plain: boolean;
  active: boolean;
  disabled: boolean;
  noBorder: boolean;
}) {
  const { color, weight = 'solid', disabled, active, plain, noBorder } = props;

  if (plain) {
    return 'text-black';
  }

  if (color === 'primary') {
    return classNames(
      'text-white',
      { border: !noBorder },
      active ? 'bg-black/80 border-black/80' : 'bg-black border-black',
      { 'opacity-50': disabled },
      { 'hover:bg-black/80 hover:border-black': !disabled },
      'focus-visible:outline-primary-5'
    );
  }

  if (color === 'secondary') {
    return classNames(
      'text-black',
      { 'border hover:border': !noBorder },
      active ? 'bg-black/5 border-black' : 'bg-white border-black',
      { 'opacity-50': disabled },
      { 'hover:bg-black/5 hover:border-black': !disabled },
      'focus-visible:outline-primary-5'
    );
  }

  if (color === 'callout') {
    return classNames(
      'text-black',
      { 'border hover:border': !noBorder },
      active ? 'bg-black/5 border-black' : 'bg-white border-black',
      { 'opacity-50': disabled },
      { 'hover:bg-black/5 hover:border-black': !disabled },
      'focus-visible:outline-primary-5 bg-callout-2 hover:bg-callout-3'
    );
  }

  if (color === 'tertiary') {
    return classNames(
      { border: !noBorder },
      'border-black/10',
      active && !disabled ? 'bg-black text-white' : 'bg-neutral-1 text-black',
      { 'opacity-50': disabled },
      { 'hover:bg-neutral-2': !disabled && !active }
    );
  }

  if (color === 'neutral') {
    return classNames(
      'text-black',
      { 'border border-transparent': !noBorder },
      active
        ? 'bg-black/10 border-black/10'
        : {
            'bg-black/5': weight === 'solid',
            'border-black/5': weight === 'solid' || weight === 'outline',
            'hover:bg-black/10 hover:border-black/10': weight !== 'inline'
          }
    );
  }

  if (color == 'default') {
    if (disabled) {
      return 'bg-gray-100 text-gray-900 ring-1 ring-inset ring-gray-300';
    } else {
      return 'bg-white text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50';
    }
  }
}

function getButtonFlexClasses(props: ButtonProps) {
  if (
    props.flex ||
    props.isLoading ||
    props.icon ||
    props.href ||
    (Array.isArray(props.children) && props.children.length > 1)
  ) {
    return classNames('inline-flex items-center');
  }

  return undefined;
}

export const Button = React.forwardRef(
  (props: ButtonProps, ref: ForwardedRef<HTMLButtonElement>) => {
    const {
      isLoading,
      isDisabled,
      isStatic,
      isActive,
      plain,
      type,
      size = 'sm',
      weight = 'solid',
      side,
      color,
      wFull,
      noBorder,
      justify,
      clickArea,
      className,
      tip,
      href,
      children,
      icon: Icon,
      loader: Loader = ButtonLoader,
      iconProps,
      ...rest
    } = props;

    const Component = props.component || (href ? 'a' : AriaButton);

    const tooltipId = useId();
    const finalTip = tip
      ? {
          id: tooltipId,
          ...(typeof tip === 'string'
            ? {
                content: tip
              }
            : tip)
        }
      : null;

    const finalIcon = isLoading ? (
      <div className={'flex justify-center items-center'}>
        <Loader />
      </div>
    ) : typeof Icon === 'string' ? (
      <img className='h-4 w-4' aria-hidden='true' src={Icon} />
    ) : isValidElementType(Icon) ? (
      <Icon {...iconProps} className={classNames('w-4 h-4 shrink-0', iconProps?.className)} />
    ) : (
      Icon
    );

    const iconOnly = Boolean(finalIcon && !children);

    return (
      <>
        <Component
          ref={ref}
          type={type}
          href={href}
          data-tooltip-id={finalTip?.id}
          className={classNames(
            'items-center font-semibold whitespace-nowrap max-w-full transition',
            {
              'focus-visible:outline-0 focus:outline-0 focus-visible:ring-2 focus-visible:ring-primary-5 focus-visible:ring-offset-1':
                !isDisabled
            },
            {
              'justify-start': justify === 'start',
              'justify-center': justify === 'center',
              'justify-end': justify === 'end',
              'justify-between': justify === 'between'
            },
            {
              rounded: !side,
              'rounded-l': side === 'left',
              'rounded-r': side === 'right'
            },
            plain
              ? ''
              : getButtonSizeClasses({
                  size,
                  color,
                  withIcon: Boolean(finalIcon),
                  iconOnly,
                  gap: props.gap
                }),
            color
              ? getButtonColorClasses({
                  color,
                  weight,
                  plain: plain === true,
                  active: isActive === true,
                  disabled: isDisabled === true,
                  noBorder: noBorder === true
                })
              : '',
            getButtonFlexClasses({ ...props, icon: finalIcon }),
            wFull && 'w-full',
            isDisabled || isStatic ? 'cursor-default' : 'cursor-pointer',
            { 'after:absolute after:inset-0': clickArea },
            className
          )}
          isDisabled={isDisabled || isStatic}
          {...rest}
        >
          {finalIcon}
          {children}
        </Component>

        {finalTip ? <Tooltip {...finalTip}>{finalTip.content}</Tooltip> : null}
      </>
    );
  }
);

export default Button;
