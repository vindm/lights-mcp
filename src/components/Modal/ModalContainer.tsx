import React, { ReactNode } from 'react';
import { ModalAnimate, ModalPosition, ModalSize } from '#/src/components/Modal/types';
import { Modal as BaseModal } from 'react-aria-components';
import classNames from '#/src/utils/classNames';

export const ModalContainer: React.FC<{
  size?: ModalSize;
  position?: ModalPosition;
  animate?: ModalAnimate;
  hFull?: boolean;
  wFull?: boolean;
  width?: string;
  className?: string;
  children: ReactNode;
}> = (props) => {
  const {
    size,
    position = 'center',
    animate = 'zoom',
    width,
    wFull,
    hFull,
    className,
    ...rest
  } = props;

  return (
    <BaseModal
      {...rest}
      style={{ width }}
      className={({ isEntering, isExiting }) =>
        classNames(
          className,
          'absolute overflow-y-auto align-middle text-left max-w-full',
          'bg-white shadow-xl',
          {
            'left-0 top-1/2 -translate-y-1/2': position === 'left',
            'right-0 top-1/2 -translate-y-1/2': position === 'right',
            'top-0 left-1/2 -translate-x-1/2': position === 'top',
            'bottom-0 left-1/2 -translate-x-1/2': position === 'bottom',
            'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg': position === 'center'
          },
          {
            'sm:max-w-sm': size === 'sm',
            'sm:max-w-md': size === 'md',
            'sm:max-w-lg': size === 'lg',
            'sm:max-w-xl': size === 'xl',
            'sm:max-w-2xl': size === '2xl',
            'sm:max-w-3xl': size === '3xl'
          },
          { 'h-full': hFull },
          { 'w-full': wFull }
        )
      }
    />
  );
};
