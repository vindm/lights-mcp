import { nanoid } from 'nanoid';
import React, { Children, useState } from 'react';
import { Tooltip, classNames } from '#/packages/ui';
import { Avatar, AvatarProps } from '#/packages/ui/src/components/Avatar/AvatarInitials';

export const AvatarStack: React.FC<{
  size?: AvatarProps['size'];
  total?: number;
  limit?: number;
  avatarClassName?: string;
  defaultColor?: string;
  Component?: React.FC<Partial<AvatarProps>>;
  children: any;
}> = (props) => {
  const {
    size = 'lg',
    avatarClassName,
    Component = Avatar,
    children,
    limit = 5,
    defaultColor = 'bg-neutral-1'
  } = props;

  const arrayChildren = Children.toArray(children).filter(Boolean);

  const limitedArrayChildren =
    arrayChildren.length > limit ? arrayChildren.slice(0, limit) : arrayChildren;

  const { total = arrayChildren.length } = props;
  const left = total ? total - limit : 0;

  return (
    <div className={classNames('relative inline-flex', {})} style={{ direction: 'rtl' }}>
      {left > 0 ? (
        <Component
          size={size}
          className={classNames(avatarClassName, 'z-10 outline outline-white shadow-md -ml-0.5')}
          defaultColor={defaultColor}
        >
          <span className={'text-[10px] font-semibold'} style={{ direction: 'ltr' }}>
            +{Math.min(99, left)}
          </span>
        </Component>
      ) : null}
      {Children.map(limitedArrayChildren, (child, index) => {
        const id = child.props.id;
        const tooltipId = nanoid();

        return (
          <>
            <Component
              id={id}
              key={id || index}
              size={size}
              className={classNames(
                avatarClassName,
                'z-10 outline outline-white shadow-md',
                index === limitedArrayChildren.length - 1 ? '' : '-ml-1'
              )}
              defaultColor={defaultColor}
              data-tooltip-id={`avatar-${id || index}-${tooltipId}`}
            >
              {child}
            </Component>

            <Tooltip
              id={`avatar-${id || index}-${tooltipId}`}
              positionStrategy={'fixed'}
              style={{ direction: 'ltr' }}
            >
              {child.props.tooltip}
            </Tooltip>
          </>
        );
      })}
    </div>
  );
};
