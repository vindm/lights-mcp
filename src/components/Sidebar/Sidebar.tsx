'use client';
import React from 'react';
import { useResizableElement, UseResizableElementProps } from '#/src/hooks/useResizableElement';
import {
  ModalBody,
  ModalCloseButton,
  ModalContainer,
  ModalHeader,
  ModalHeading,
  ModalOverlay,
  ModalProps
} from '#/src/components/Modal';
import { Dialog } from 'react-aria-components';
import { SidebarResizeHandler } from '#/src/components/Sidebar/SidebarResizeHandler';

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
        <Dialog role='dialog' className='outline-none relative h-full'>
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
