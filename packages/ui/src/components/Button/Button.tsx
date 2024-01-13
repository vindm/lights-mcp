'use client';
import React, { ForwardedRef, useId } from 'react';
import { Button as AriaButton } from 'react-aria-components';
import { classNames } from '../../utils/classNames';
import { Tooltip } from '../Tooltip';
import { ButtonProps } from './types';
import {
  getButtonBaseClasses,
  getButtonLayoutClasses,
  getButtonSizeClasses,
  getButtonViewClasses
} from './classes';
import { getButtonTooltip } from './getButtonTooltip';
import { getButtonIcon } from './getButtonIcon';

export const Button = React.forwardRef(
  (props: ButtonProps, ref: ForwardedRef<HTMLButtonElement>) => {
    const {
      type,
      plain,
      size = 'sm',
      color,
      weight = 'solid',
      side,
      flex: initialFlex,
      wFull,
      justify,
      noBorder,
      clickArea,
      isLoading,
      isDisabled,
      isStatic,
      isActive,
      href,
      tip,
      loader,
      icon: initialIcon,
      iconProps,
      children,
      className,
      ...rest
    } = props;

    const Component = props.component || (href ? 'a' : AriaButton);

    const id = useId();
    const tooltip = getButtonTooltip({ tip, id });

    const icon = getButtonIcon({
      icon: initialIcon,
      iconProps,
      loader,
      isLoading
    });
    const withIcon = Boolean(icon);
    const iconOnly = Boolean(icon && !children);

    const flex = Boolean(
      initialFlex || withIcon || href || (Array.isArray(children) && children.length > 1)
    );

    const extraProps =
      Component === AriaButton
        ? {
            isDisabled: isDisabled || isStatic
          }
        : {
            disabled: isDisabled || isStatic
          };

    return (
      <>
        <Component
          ref={ref}
          type={type}
          href={href}
          data-tooltip-id={tooltip?.id}
          className={classNames(
            getButtonBaseClasses({ isDisabled, isStatic, clickArea }),
            getButtonLayoutClasses({ wFull, flex, justify }),
            getButtonSizeClasses({ color, size, side, plain, withIcon, iconOnly }),
            getButtonViewClasses({ color, weight, plain, isActive, isDisabled, noBorder }),
            className
          )}
          {...(Component === AriaButton
            ? {
                isDisabled: isDisabled || isStatic
              }
            : {
                disabled: isDisabled || isStatic
              })}
          {...rest}
        >
          {icon}
          {children}
        </Component>

        {tooltip ? <Tooltip {...tooltip}>{tooltip.content}</Tooltip> : null}
      </>
    );
  }
);

export default Button;
