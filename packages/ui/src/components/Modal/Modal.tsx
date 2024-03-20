'use client';
import React from 'react';
import { ModalProps } from './types';
import { ModalOverlay } from './ModalOverlay';
import { ModalContainer } from './ModalContainer';
import { ModalBody } from './ModalBody';
import { ModalHeader } from './ModalHeader';
import { ModalHeading, ModalSubHeading } from './ModalHeading';
import { ModalCloseButton } from './ModalCloseButton';
import { ModalDialog } from './ModalDialog';

export const Modal: React.FC<ModalProps> = (props) => {
  const {
    show,
    size = 'lg',
    animate = 'zoom',
    position = 'center',
    wFull,
    hFull,
    title,
    subtitle,
    absoluteHeader,
    isDismissable = true,
    withClose = true,
    overflowHidden = false,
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
        className={'w-full max-h-full'}
      >
        <ModalDialog position={position} overflowHidden={overflowHidden}>
          {({ close }) => (
            <>
              <ModalHeader absolute={absoluteHeader}>
                <div className={'flex flex-col gap-y-1'}>
                  {title ? <ModalHeading>{title}</ModalHeading> : null}
                  {subtitle ? <ModalSubHeading>{subtitle}</ModalSubHeading> : null}
                </div>
                {withClose ? <ModalCloseButton onPress={close} /> : null}
              </ModalHeader>

              <ModalBody overflowHidden={overflowHidden} noPadding={noPadding}>
                {children}
              </ModalBody>
            </>
          )}
        </ModalDialog>
      </ModalContainer>
    </ModalOverlay>
  );
};
