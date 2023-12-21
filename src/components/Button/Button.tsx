'use client';
import Link from 'next/link';
import React, { ComponentType, ForwardedRef, useId } from 'react';
import { ForwardRef, isValidElementType } from 'react-is';
import { Button as AriaButton, ButtonProps as AriaButtonProps } from 'react-aria-components';
import classNames from '#/src/utils/classNames';
import { Tooltip, TooltipProps } from '#/src/components/Tooltip';
import { ButtonLoader } from './ButtonLoader';

type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type ButtonColor = 'primary' | 'secondary' | 'tertiary' | 'callout' | 'neutral' | 'default';

type ButtonTooltipProps = TooltipProps & { id?: string; content: React.ReactNode };

export interface ButtonProps extends AriaButtonProps {
  size?: ButtonSize;
  isStatic?: boolean;
  isActive?: boolean;
  isLoading?: boolean;
  isDisabled?: boolean;
  component?: ComponentType<any>;
  justify?: 'start' | 'center' | 'end' | 'between';
  gap?: number;
  to?: string;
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
  icon?: React.ReactNode | ForwardRef;
  iconProps?: { className?: string };
  onClick?: () => void;
}

function getButtonSizeClasses(props: ButtonProps) {
  const { size, icon, color } = props;

  const needGap = Boolean(icon);
  const needIncreasePadding = Boolean(icon) && color === 'primary';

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
    pl = 'pl-3';
    pr = needIncreasePadding ? 'pr-4' : 'pr-3';
    gap = 'gap-x-2.5';
  } else if (size == 'lg') {
    h = 'h-8';
    pl = 'pl-3';
    pr = needIncreasePadding ? 'pr-4' : 'pr-3';
    gap = 'gap-x-2.5';
    text = 'text-sm';
  } else if (size == 'xl') {
    h = 'h-10';
    pl = 'pl-4';
    pr = needIncreasePadding ? 'pr-5' : 'pr-4';
    gap = 'gap-x-3.5';
    text = 'text-sm';
  }

  return classNames(h, pl, pr, needGap ? gap : props.gap && `gap-${props.gap}`, text);
}

function getButtonColor({
  color,
  disabled,
  active,
  plain,
  noBorder
}: {
  color: ButtonColor;
  disabled: boolean;
  active: boolean;
  plain: boolean;
  noBorder: boolean;
}) {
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
      { border: !noBorder },
      active
        ? 'border-bg-black/10 bg-black/10'
        : 'border-transparent hover:bg-black/5 hover:border-black/5'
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

function shouldBeFlex(props: ButtonProps) {
  if (
    props.flex ||
    props.isLoading ||
    props.icon ||
    props.to ||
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
      size,
      weight,
      side,
      color,
      wFull,
      noBorder,
      justify,
      clickArea,
      className,
      tip,
      to,
      href,
      children,
      icon: Icon,
      iconProps,
      ...rest
    } = props;

    const Component = props.component || (to ? Link : href ? 'a' : AriaButton);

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
        <ButtonLoader />
      </div>
    ) : typeof Icon === 'string' ? (
      <img className='h-4 w-4' aria-hidden='true' src={Icon} />
    ) : isValidElementType(Icon) ? (
      <Icon {...iconProps} className={classNames('w-4 h-4 shrink-0', iconProps?.className)} />
    ) : (
      Icon
    );

    return (
      <>
        <Component
          ref={ref}
          type={type}
          href={to || href}
          data-tooltip-id={finalTip?.id}
          className={classNames(
            'items-center font-semibold whitespace-nowrap',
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
            plain ? '' : getButtonSizeClasses({ size: 'sm', ...props, icon: finalIcon }),
            color &&
              getButtonColor({
                color,
                plain: plain === true,
                active: isActive === true,
                disabled: isDisabled === true,
                noBorder: noBorder === true
              }),
            shouldBeFlex({ ...props, icon: finalIcon }),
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
