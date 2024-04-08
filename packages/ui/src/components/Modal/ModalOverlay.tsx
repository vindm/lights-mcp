import React from 'react';
import {
  ModalOverlay as BaseModalOverlay,
  ModalOverlayProps as BaseModalOverlayProps
} from 'react-aria-components';
import { classNames } from '../../utils/classNames';

export type ModalOverlayProps = BaseModalOverlayProps;

export const ModalOverlay: React.FC<ModalOverlayProps> = (props) => (
  <BaseModalOverlay
    {...props}
    className={({ isEntering, isExiting }) =>
      classNames(
        props.className,
        'fixed inset-0 z-40 overflow-y-auto min-h-full',
        'flex text-center bg-gray-500/75 backdrop-blur-sm',
        {
          'animate-in fade-in duration-300 ease-out': isEntering,
          'animate-out fade-out duration-200 ease-in': isExiting
        }
      )
    }
  />
);
