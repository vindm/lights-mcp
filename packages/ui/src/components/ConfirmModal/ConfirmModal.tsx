import { ReactNode } from 'react';
import { Button, Modal } from '#/packages/ui';

type ConfirmModalProps = {
  isOpen: boolean;
  title: string;
  message: ReactNode;
  confirmLabel: string;
  confirmLoadingLabel: string;
  isSubmitting?: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export const ConfirmModal = ({
  isOpen,
  title,
  message,
  confirmLabel,
  confirmLoadingLabel,
  isSubmitting = false,
  onClose,
  onConfirm
}: ConfirmModalProps) => {
  return (
    <Modal
      show={isOpen}
      onClose={isSubmitting ? undefined : onClose}
      title={title}
      subtitle={message}
    >
      <div className='flex justify-end mt-8 gap-2'>
        <Button size='md' color='destructive' onClick={onConfirm} isDisabled={isSubmitting}>
          {isSubmitting ? confirmLoadingLabel : confirmLabel}
        </Button>
        <Button size='md' color='default' onClick={onClose} isDisabled={isSubmitting}>
          Cancel
        </Button>
      </div>
    </Modal>
  );
};
