'use client';
import { ReactNode } from 'react';
import classNames from '#/src/utils/classNames';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { Button, Dialog, Heading, Modal as BaseModal, ModalOverlay } from 'react-aria-components';

export interface ModalProps {
  show: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
  title?: ReactNode;
  noPadding?: boolean;
  absoluteHeader?: boolean;
  onClose: () => void;
  children: ReactNode | ReactNode[];
}

export function Modal(props: ModalProps): JSX.Element {
  const { show, size = 'lg', title, absoluteHeader = true, noPadding, children, onClose } = props;

  return (
    <ModalOverlay
      isOpen={show}
      isDismissable
      onOpenChange={(isOpen) => !isOpen && onClose()}
      className={({ isEntering, isExiting }) => `
        fixed inset-0 z-20 overflow-y-auto bg-gray-500/75 flex min-h-full items-center justify-center p-4 text-center backdrop-blur-sm
        ${isEntering ? 'animate-in fade-in duration-300 ease-out' : ''}
        ${isExiting ? 'animate-out fade-out duration-200 ease-in' : ''}
      `}
    >
      <BaseModal
        className={({ isEntering, isExiting }) =>
          classNames(
            'relative overflow-hidden align-middle rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full',
            {
              'animate-in zoom-in-95 ease-out duration-300': isEntering,
              'animate-out zoom-out-95 ease-in duration-200': isExiting
            },
            {
              'sm:max-w-sm': size === 'sm',
              'sm:max-w-md': size === 'md',
              'sm:max-w-lg': size === 'lg',
              'sm:max-w-xl': size === 'xl',
              'sm:max-w-2xl': size === '2xl',
              'sm:max-w-3xl': size === '3xl'
            }
          )
        }
      >
        <Dialog role='alertdialog' className='outline-none relative'>
          {({ close }) => (
            <>
              <div
                className={classNames(
                  absoluteHeader ? 'absolute right-0 top-0' : '',
                  'hidden pt-4 px-4 sm:flex sm:pt-6 sm:px-6 justify-between items-start'
                )}
              >
                {title ? (
                  <Heading slot='title' className='text-base font-semibold leading-6 text-gray-900'>
                    {title}
                  </Heading>
                ) : null}
                <Button
                  type='button'
                  className='rounded-md bg-white text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2'
                  onPress={() => close()}
                >
                  <span className='sr-only'>Close</span>
                  <XMarkIcon className='h-6 w-6' aria-hidden='true' />
                </Button>
              </div>
              <div
                className={classNames(
                  'flex flex-col flex-1 w-full',
                  noPadding ? '' : 'px-4 pb-4 pt-5 sm:pt-4 sm:pb-6 sm:px-6'
                )}
              >
                {children}
              </div>
            </>
          )}
        </Dialog>
      </BaseModal>
    </ModalOverlay>
  );
}
