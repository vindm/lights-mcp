'use client';
import React from 'react';
import { ModalBody } from './ModalBody';
import { ModalCloseButton } from './ModalCloseButton';
import { ModalContainer } from './ModalContainer';
import { ModalDialog } from './ModalDialog';
import { ModalHeader } from './ModalHeader';
import { ModalHeading, ModalSubHeading } from './ModalHeading';
import { ModalOverlay } from './ModalOverlay';
import { ModalProps } from './types';

export const Modal: React.FC<ModalProps> = (props) => {
  const {
    show,
    size = 'lg',
    animate = 'fade',
    position = 'center',
    wFull = true,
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
      position={position}
      onOpenChange={(isOpen) => !isOpen && onClose()}
    >
      <ModalContainer size={size} wFull={wFull} hFull={hFull} animate={animate} position={position}>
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
                {typeof children === 'function' ? children({ close }) : children}
              </ModalBody>
            </>
          )}
        </ModalDialog>
      </ModalContainer>
    </ModalOverlay>
  );
};
