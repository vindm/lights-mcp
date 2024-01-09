import React from 'react';
import { Dialog, DialogProps } from 'react-aria-components';
import { classNames } from '../../utils/classNames';
import { ModalProps } from './types';

export interface ModalDialogProps extends DialogProps {
  role?: DialogProps['role'];
  position: ModalProps['position'];
}

export const ModalDialog: React.FC<ModalDialogProps> = (props) => {
  const { position, role = 'alertdialog' } = props;

  return (
    <Dialog
      role={role}
      className={classNames(
        'flex flex-col items-stretch outline-none relative min-h-full bg-white shadow-lg overflow-y-auto',
        position === 'center' ? 'rounded-lg' : '',
        'sm:m-4'
      )}
    >
      {props.children}
    </Dialog>
  );
};
