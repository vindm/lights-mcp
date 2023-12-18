'use client';
import { Fragment, ReactNode } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import classNames from 'classnames';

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
    <Transition.Root show={show} as={Fragment}>
      <Dialog as='div' className='relative z-20' onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter='ease-out duration-300'
          enterFrom='opacity-0'
          enterTo='opacity-100'
          leave='ease-in duration-200'
          leaveFrom='opacity-100'
          leaveTo='opacity-0'
        >
          <div className='fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity' />
        </Transition.Child>

        <div className='fixed inset-0 z-20 overflow-y-auto'>
          <div className='flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0'>
            <Transition.Child
              as={Fragment}
              enter='ease-out duration-300'
              enterFrom='opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95'
              enterTo='opacity-100 translate-y-0 sm:scale-100'
              leave='ease-in duration-200'
              leaveFrom='opacity-100 translate-y-0 sm:scale-100'
              leaveTo='opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95'
            >
              <Dialog.Panel
                className={classNames(
                  'relative transform rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full',
                  {
                    'sm:max-w-sm': size === 'sm',
                    'sm:max-w-md': size === 'md',
                    'sm:max-w-lg': size === 'lg',
                    'sm:max-w-xl': size === 'xl',
                    'sm:max-w-2xl': size === '2xl',
                    'sm:max-w-3xl': size === '3xl'
                  }
                )}
              >
                <div
                  className={classNames(
                    absoluteHeader ? 'absolute right-0 top-0' : '',
                    'hidden p-4 sm:flex sm:p-6 justify-between items-start'
                  )}
                >
                  {title ? (
                    <Dialog.Title className='text-base font-semibold leading-6 text-gray-900'>
                      {title}
                    </Dialog.Title>
                  ) : null}
                  <button
                    type='button'
                    className='rounded-md bg-white text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2'
                    onClick={() => onClose()}
                  >
                    <span className='sr-only'>Close</span>
                    <XMarkIcon className='h-6 w-6' aria-hidden='true' />
                  </button>
                </div>
                <div
                  className={classNames(
                    'flex flex-col flex-1 w-full',
                    noPadding ? '' : 'px-4 pb-4 pt-5 sm:p-6'
                  )}
                >
                  {children}
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
}
