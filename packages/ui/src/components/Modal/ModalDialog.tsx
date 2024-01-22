import React from 'react';
import { Dialog, DialogProps } from 'react-aria-components';
import { classNames } from '../../utils/classNames';
import { ModalProps } from './types';

export interface ModalDialogProps extends DialogProps {
  role?: DialogProps['role'];
  position: ModalProps['position'];
  overflowHidden: ModalProps['overflowHidden'];
}

export const ModalDialog: React.FC<ModalDialogProps> = (props) => {
  const { position, overflowHidden, role = 'alertdialog' } = props;

  return (
    <Dialog
      role={role}
      className={classNames(
        'flex flex-col items-stretch outline-none relative min-h-full bg-white shadow-lg',
        position === 'center' ? 'rounded-lg' : '',
        'overflow-y-auto',
        overflowHidden ? 'sm:overflow-hidden' : '',
        'sm:m-4 sm:max-h-[calc(100vh-2rem)] sm:max-w-[calc(100vw-2rem)]'
      )}
    >
      {props.children}
    </Dialog>
  );
};
