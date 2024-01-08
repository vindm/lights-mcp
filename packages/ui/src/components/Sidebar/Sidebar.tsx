'use client';
import React from 'react';
import { Dialog } from 'react-aria-components';
import { useResizableElement, UseResizableElementProps } from '../../hooks';
import {
  ModalBody,
  ModalCloseButton,
  ModalContainer,
  ModalHeader,
  ModalHeading,
  ModalOverlay,
  ModalProps
} from '../Modal';
import { SidebarResizeHandler } from './SidebarResizeHandler';

type SidebarProps = Omit<UseResizableElementProps, 'storageKey'> &
  ModalProps & {
    resizeStateStorageKey?: string;
  };

export const Sidebar: React.FC<SidebarProps> = (props) => {
  const {
    show,
    title,
    animate = 'slide',
    position = 'right',
    isDismissable = true,
    widthClose = true,
    minWidth = 300,
    defaultWidth = 1000,
    maxWidth = 1500,
    resizeStateStorageKey,
    children,
    onClose
  } = props;

  const { width, isResizing, handleHandlerMouseDown } = useResizableElement({
    minWidth,
    defaultWidth,
    maxWidth,
    storageKey: resizeStateStorageKey
  });

  return (
    <ModalOverlay
      isOpen={show}
      isDismissable={isDismissable}
      onOpenChange={(isOpen) => !isOpen && onClose()}
    >
      <ModalContainer width={`${width}px`} position={position} animate={animate} hFull>
        <Dialog
          role='dialog'
          className='outline-none relative h-full max-w-full bg-white overflow-y-auto overflow-x-hidden'
        >
          {({ close }) => (
            <>
              <ModalHeader>
                {title ? <ModalHeading>{title}</ModalHeading> : null}
                {widthClose ? <ModalCloseButton onPress={close} /> : null}
              </ModalHeader>

              <ModalBody>{children}</ModalBody>

              <SidebarResizeHandler
                isResizing={isResizing}
                onPointerDown={handleHandlerMouseDown}
              />
            </>
          )}
        </Dialog>
      </ModalContainer>
    </ModalOverlay>
  );
};

export default Sidebar;
