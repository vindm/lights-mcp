'use client';
import React, { ComponentType, ForwardedRef, useId } from 'react';
import classNames from 'classnames';
import { Button as AriaButton, ButtonProps as AriaButtonProps } from 'react-aria-components';
import { Tooltip, TooltipProps } from '#/src/components/Tooltip';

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
  onClick?: () => void;
}

function getButtonSizeClasses(size: ButtonSize) {
  if (size == 'xs') {
    return 'h-7 px-2.5 py-1.5 text-xs';
  }
  if (size == 'sm') {
    return 'h-7 px-2.5 py-1.5 text-xs';
  }
  if (size == 'md') {
    return 'h-8 px-3 py-2 text-xs';
  }
  if (size == 'lg') {
    return 'h-8 px-3 py-2 text-sm';
  }
  if (size == 'xl') {
    return 'px-3.5 py-2.5 text-sm';
  }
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
    (Array.isArray(props.children) && props.children.length > 1)
  ) {
    return classNames('inline-flex items-center', props.gap ? `gap-x-${props.gap}` : 'gap-x-1');
  }
  return undefined;
}

function getLoader() {
  return (
    <svg
      aria-hidden='true'
      role='status'
      className='inline w-4 h-4 text-white animate-spin'
      viewBox='0 0 100 101'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z'
        fill='#E5E7EB'
      />
      <path
        d='M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z'
        fill='currentColor'
      />
    </svg>
  );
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
      children,
      ...rest
    } = props;
    const baseClasses = 'items-center font-semibold whitespace-nowrap';

    const loadingComponent = getLoader();
    const Component = props.component || AriaButton;

    const renderedChildren =
      typeof children == 'function' ? (
        isLoading ? (
          function (renderProps: any) {
            return (
              <>
                <div className={'mr-2 flex justify-center items-center'}>{loadingComponent}</div>
                {children(renderProps)}
              </>
            );
          }
        ) : (
          children
        )
      ) : isLoading ? (
        <>
          <div className={'mr-2 flex justify-center items-center'}>{loadingComponent}</div>
          {children}
        </>
      ) : (
        children
      );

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

    return (
      <>
        <Component
          ref={ref}
          type={type}
          data-tooltip-id={finalTip?.id}
          className={classNames(
            baseClasses,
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
            plain ? '' : getButtonSizeClasses(size || 'sm', weight),
            color &&
              getButtonColor({
                color,
                disabled: isDisabled === true,
                active: isActive === true,
                plain: plain === true,
                noBorder: noBorder === true
              }),
            shouldBeFlex(props),
            wFull && 'w-full',
            isDisabled || isStatic ? 'cursor-default' : 'cursor-pointer',
            { 'after:absolute after:inset-0': clickArea },
            className
          )}
          isDisabled={isDisabled || isStatic}
          {...rest}
        >
          {renderedChildren}
        </Component>

        {finalTip ? <Tooltip {...finalTip}>{finalTip.content}</Tooltip> : null}
      </>
    );
  }
);

export default Button;
