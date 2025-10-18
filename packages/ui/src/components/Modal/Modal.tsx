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
import { classNames } from '../../utils';

export const Modal: React.FC<ModalProps & { overlayStyle?: React.CSSProperties }> = (props) => {
  const {
    show,
    size = 'lg',
    animate = 'fade',
    position = 'center',
    wFull = true,
    hFull,
    isDismissable = true,
    overflowHidden = false,
    children,
    onClose,
    dialogClassName,
    ariaLabel,
    overlayClassName,
    overlayStyle,
    ...rest
  } = props;

  return (
    <ModalOverlay
      isOpen={show}
      isDismissable={isDismissable}
      className={classNames('p-4', size === 'full' && 'p-0', overlayClassName)}
      position={position}
      onOpenChange={(isOpen) => !isOpen && onClose?.()}
      style={overlayStyle}
    >
      <ModalContainer size={size} wFull={wFull} hFull={hFull} animate={animate} position={position}>
        <ModalDialog
          aria-label={ariaLabel}
          position={position}
          overflowHidden={overflowHidden}
          className={dialogClassName}
        >
          {({ close }) => (
            <ModelContent {...rest} overflowHidden={overflowHidden} close={close} size={size}>
              {children}
            </ModelContent>
          )}
        </ModalDialog>
      </ModalContainer>
    </ModalOverlay>
  );
};

const ModelContent = (
  props: Omit<
    ModalProps,
    'show' | 'animate' | 'position' | 'wFull' | 'hFull' | 'isDismissable' | 'onClose'
  > & {
    close: () => void;
    beforeHeader?: React.ReactNode;
  }
) => {
  const {
    absoluteHeader,
    type,
    title,
    subtitle,
    withClose = true,
    overflowHidden,
    noPadding,
    bodyClassName,
    children,
    close,
    headerClassName,
    extraNearCloseButton
  } = props;

  if (type === 'announcement') {
    return <AnnouncementModelContent {...props} />;
  }

  return (
    <>
      {title || subtitle || withClose ? (
        <ModalHeader absolute={absoluteHeader} className={headerClassName}>
          <div className={'flex flex-col gap-y-2 overflow-hidden'}>
            {title ? <ModalHeading>{title}</ModalHeading> : null}
            {subtitle ? <ModalSubHeading>{subtitle}</ModalSubHeading> : null}
          </div>

          <div className='flex flex-row gap-x-4 items-center'>
            {extraNearCloseButton}
            {withClose ? <ModalCloseButton onPress={close} /> : null}
          </div>
        </ModalHeader>
      ) : null}

      <ModalBody overflowHidden={overflowHidden} noPadding={noPadding} className={bodyClassName}>
        {typeof children === 'function' ? children({ close }) : children}
      </ModalBody>
    </>
  );
};

const AnnouncementModelContent = (
  props: Omit<
    ModalProps,
    'show' | 'animate' | 'position' | 'wFull' | 'hFull' | 'isDismissable' | 'onClose'
  > & {
    close: () => void;
    beforeHeader?: React.ReactNode;
  }
) => {
  const {
    absoluteHeader,
    title,
    subtitle,
    withClose,
    overflowHidden,
    noPadding,
    children,
    beforeHeader,
    close
  } = props;

  return (
    <>
      {beforeHeader}
      {title || subtitle || withClose ? (
        <ModalHeader absolute={absoluteHeader}>
          <div className={classNames('flex flex-col gap-y-4', 'w-full text-center')}>
            {title ? <ModalHeading className={'text-3xl'}>{title}</ModalHeading> : null}
            {subtitle ? <ModalSubHeading>{subtitle}</ModalSubHeading> : null}
          </div>
          {withClose ? <ModalCloseButton onPress={close} /> : null}
        </ModalHeader>
      ) : null}

      <ModalBody overflowHidden={overflowHidden} noPadding={noPadding}>
        {typeof children === 'function' ? children({ close }) : children}
      </ModalBody>
    </>
  );
};
