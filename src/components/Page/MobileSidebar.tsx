import React, { Fragment } from 'react';
import { usePathname } from 'next/navigation';
import { Dialog, Transition } from '@headlessui/react';
import { Cog8ToothIcon, HomeIcon, XMarkIcon } from '@heroicons/react/24/outline';
import Superads from '#/src/assets/superads.png';
import WorkspaceDropdown from '#/src/components/workspace/WorkspaceDropdown';
import MenuItem from '#/src/components/Page/MenuItem';
import ReportMenu from '#/src/components/ReportMenu/ReportMenu';

export const MobileSidebar: React.FC<{
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}> = (props) => {
  const pathname = usePathname();
  const { sidebarOpen, setSidebarOpen } = props;

  return (
    <Transition.Root show={sidebarOpen} as={Fragment}>
      <Dialog as='div' className='relative z-20 lg:hidden' onClose={setSidebarOpen}>
        <Transition.Child
          as={Fragment}
          enter='transition-opacity ease-linear duration-300'
          enterFrom='opacity-0'
          enterTo='opacity-100'
          leave='transition-opacity ease-linear duration-300'
          leaveFrom='opacity-100'
          leaveTo='opacity-0'
        >
          <div className='fixed inset-0 bg-gray-900/80' />
        </Transition.Child>

        <div className='fixed inset-0 flex'>
          <Transition.Child
            as={Fragment}
            enter='transition ease-in-out duration-300 transform'
            enterFrom='-translate-x-full'
            enterTo='translate-x-0'
            leave='transition ease-in-out duration-300 transform'
            leaveFrom='translate-x-0'
            leaveTo='-translate-x-full'
          >
            <Dialog.Panel className='relative mr-16 flex w-full max-w-xs flex-1'>
              <Transition.Child
                as={Fragment}
                enter='ease-in-out duration-300'
                enterFrom='opacity-0'
                enterTo='opacity-100'
                leave='ease-in-out duration-300'
                leaveFrom='opacity-100'
                leaveTo='opacity-0'
              >
                <div className='absolute left-full top-0 flex w-16 justify-center pt-5'>
                  <button
                    type='button'
                    className='-m-2.5 p-2.5'
                    onClick={() => setSidebarOpen(false)}
                  >
                    <span className='sr-only'>Close sidebar</span>
                    <XMarkIcon className='h-6 w-6 text-white' aria-hidden='true' />
                  </button>
                </div>
              </Transition.Child>

              {/* Sidebar component, swap this element with another sidebar if you like */}
              <div className='flex grow flex-col gap-y-5 overflow-y-auto bg-gradient-to-r from-primary-7 from-30% to-primary-8 px-6 pb-4'>
                <div className='flex h-16 shrink-0 items-center'>
                  <img className='h-16 w-auto m-auto' src={Superads.src} alt='Superads' />
                  <span className='ml-2 text-indigo-600'></span>
                </div>
                <nav className='flex flex-1 flex-col'>
                  <ul role='list' className='flex flex-1 flex-col gap-y-7'>
                    <li>
                      <ul role='list' className='-mx-2 space-y-1'>
                        <WorkspaceDropdown />
                        <MenuItem name='Home' href='/' icon={HomeIcon} current={pathname == '/'} />
                        <MenuItem
                          name='Settings & members'
                          href={`/settings/members?from=${pathname}`}
                          icon={Cog8ToothIcon}
                        />
                      </ul>
                      <div className='flex'>
                        <div className='flex-1 text-xs font-semibold leading-6 text-gray-200 -mx-2 mt-2'>
                          Reports
                        </div>
                        <button className='flex-0 font-bold text-gray-400 hover:text-indigo-600'>
                          +
                        </button>
                      </div>
                      {<ReportMenu />}
                    </li>
                    <li className='mt-auto'></li>
                  </ul>
                </nav>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition.Root>
  );
};
