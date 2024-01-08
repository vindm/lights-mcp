'use client';
import React from 'react';
import { Dialog } from 'react-aria-components';
import { ModalProps } from './types';
import { ModalOverlay } from './ModalOverlay';
import { ModalContainer } from './ModalContainer';
import { ModalBody } from './ModalBody';
import { ModalHeader } from './ModalHeader';
import { ModalHeading } from './ModalHeading';
import { ModalCloseButton } from './ModalCloseButton';

export const Modal: React.FC<ModalProps> = (props) => {
  const {
    show,
    size = 'lg',
    animate = 'zoom',
    position = 'center',
    wFull,
    hFull,
    title,
    absoluteHeader = true,
    isDismissable = true,
    widthClose = true,
    noPadding,
    children,
    onClose
  } = props;

  return (
    <ModalOverlay
      isOpen={show}
      isDismissable={isDismissable}
      className={'p-4'}
      onOpenChange={(isOpen) => !isOpen && onClose()}
    >
      <ModalContainer
        size={size}
        wFull={wFull}
        hFull={hFull}
        animate={animate}
        position={position}
        className={'sm:w-full max-h-[calc(100vh-2rem)]'}
      >
        <Dialog
          role='alertdialog'
          className='flex flex-col items-stretch outline-none relative min-h-full'
        >
          {({ close }) => (
            <>
              <ModalHeader absolute={absoluteHeader}>
                {title ? <ModalHeading>{title}</ModalHeading> : null}
                {widthClose ? <ModalCloseButton onPress={close} /> : null}
              </ModalHeader>

              <ModalBody noPadding={noPadding}>{children}</ModalBody>
            </>
          )}
        </Dialog>
      </ModalContainer>
    </ModalOverlay>
  );
};
