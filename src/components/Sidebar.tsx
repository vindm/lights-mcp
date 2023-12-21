'use client';
import React, { Fragment } from 'react';
import classNames from '#/src/utils/classNames';
import { Dialog, Transition } from '@headlessui/react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { useResizableElement, UseResizableElementProps } from '#/src/hooks/useResizableElement';

type SidebarProps = UseResizableElementProps & {
  title: React.ReactNode;
  children: React.ReactNode;
  open: boolean;
  handleClose: () => void;
};

export default function Sidebar(props: SidebarProps) {
  const { minWidth = 300, defaultWidth = 1000, maxWidth = 1500 } = props;

  const { width, isResizing, handleHandlerMouseDown } = useResizableElement({
    minWidth,
    defaultWidth,
    maxWidth,
    storageKey: 'breakdown-sidebar-width'
  });

  return (
    <Transition.Root show={props.open} as={Fragment}>
      <Dialog as='div' className='relative z-20' onClose={props.handleClose}>
        <div className='fixed inset-0' />

        <div className='fixed inset-0 overflow-hidden'>
          <div className='absolute inset-0 overflow-hidden bg-gray-500 bg-opacity-50'>
            <div className='pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10'>
              <Transition.Child
                as={Fragment}
                enter='transform transition ease-in-out duration-1000 sm:duration-700'
                enterFrom='translate-x-full'
                enterTo='translate-x-0'
                leave='transform transition ease-in-out duration-1000 sm:duration-700'
                leaveFrom='translate-x-0'
                leaveTo='translate-x-full'
              >
                <Dialog.Panel className='pointer-events-auto' style={{ width }}>
                  <div className='relative flex h-full flex-col overflow-y-scroll bg-white py-6 px-4 sm:px-6 shadow-xl'>
                    <div className=''>
                      <div className='flex items-start justify-between'>
                        <Dialog.Title className='text-base font-semibold leading-6 text-gray-900'>
                          {props.title}
                        </Dialog.Title>
                        <div className='ml-3 flex h-7 items-center'>
                          <button
                            type='button'
                            className='rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2'
                            onClick={props.handleClose}
                          >
                            <span className='sr-only'>Close panel</span>
                            <XMarkIcon className='h-6 w-6' aria-hidden='true' />
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className='relative mt-6 flex-1 '>{props.children}</div>
                    <div
                      className={classNames(
                        'absolute top-0 left-0 bottom-0 w-1 cursor-col-resize select-none touch-none hover:bg-primary-5 transition',
                        isResizing ? 'bg-primary-5' : 'bg-transparent'
                      )}
                      onMouseDown={handleHandlerMouseDown}
                    />
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
}
