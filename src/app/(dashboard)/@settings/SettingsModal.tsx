'use client';

import { Bars3Icon, ChevronDownIcon } from '@heroicons/react/20/solid';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { DialogTrigger } from 'react-aria-components';
import { isValidRelativePath } from '#/packages/authentication/utils/isValidRelativePath';
import { Button, Modal, classNames, firstLetterUp, useScrollDirection } from '#/packages/ui';
import { LayoutContext } from '#/src/components/Page/PageLayout/PageLayout';
import { MobileSidebar } from '#/src/components/Page/Sidebar/MobileSidebar';
import { SettingsSidebarMenu } from './settings-sidebar-menu';

export default function SettingsModal({ children }: { children: React.ReactNode }) {
  const { replace, back } = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // To exit from modal.
  if (!pathname.includes('settings')) {
    return null;
  }

  // Uppercase the last word of the pathname and replace '-' with a space.
  const pageName = firstLetterUp(pathname.split('/').pop()?.replace(/-/g, ' ') || '');

  const handleClose = () => {
    const from = searchParams.get('from');

    if (!isValidRelativePath(from)) {
      replace('/');
      return;
    }

    if (from !== 'popup') {
      replace(from || '/');
    } else {
      back();
    }
  };

  return (
    <Modal
      ariaLabel={pathname}
      size={'10/12'}
      show
      onClose={handleClose}
      noPadding
      withClose={false}
      absoluteHeader
      dialogClassName='h-[calc(100vh-2rem)]'
      headerClassName='pt-3 sm:pt-3 sm:px-6 lg:pt-2'
      overflowHidden
    >
      <div className='flex flex-col lg:flex-row relative h-full'>
        <ModalMenu
          mobileSidebar={<SettingsSidebarMenu />}
          header={pageName}
          onClose={handleClose}
        />

        <div className='w-full overflow-auto my-2 relative'>
          <div className='sticky top-0 left-0 right-0 h-8 from-white via-white to-transparent from-0% via-10% to-100% bg-gradient-to-b z-30' />
          <div className='relative p-4 sm:p-8 -mt-8 md:-mt-12 lg:-mt-8'>
            {children}
            <div className='sticky bottom-0 left-0 right-0 h-8 from-white via-white to-transparent from-0% via-10% to-100% bg-gradient-to-t z-30' />
          </div>
        </div>
      </div>
    </Modal>
  );
}

interface ModalMenuProps {
  mobileSidebar: React.ReactNode;
  from?: string;
  header: string;
  onClose: () => void;
}

const ModalMenu = (props: ModalMenuProps) => {
  const { mobileSidebar, from, header, onClose } = props;

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const scrollDirection = useScrollDirection();

  return (
    <LayoutContext.Provider
      value={{
        setSidebarOpen,
        sidebarOpen
      }}
    >
      <aside
        data-test-id={'modal-sidebar'}
        className='hidden lg:block z-10 w-full max-w-[206px] bg-secondary-100 py-4'
      >
        <div className='hidden lg:flex grow flex-col gap-y-3 rounded-tl-lg lg:fixed '>
          <SettingsSidebarMenu />
        </div>
      </aside>
      <div className='lg:hidden sticky top-0 left-0 right-0 z-40 '>
        <div
          className={classNames(
            'lg:hidden sticky z-40 transition-all',
            scrollDirection === 'down' ? '-top-24' : 'top-0',
            'flex h-12 mb-1 px-2 gap-x-4 shrink-0 items-center',
            'bg-secondary-100'
          )}
        >
          <DialogTrigger isOpen={sidebarOpen} onOpenChange={setSidebarOpen}>
            <div className='relative flex flex-1 w-fit'>
              <Button
                key={sidebarOpen ? 'open' : 'close'}
                isActive={sidebarOpen}
                color={'neutral'}
                weight={'ghost'}
                size={'xl'}
                type='button'
                className='p-1 text-gray-700 lg:hidden gap-x-2'
                disableExtraIconPadding
                icon={Bars3Icon}
              >
                <span>Settings - {header}</span>
                <ChevronDownIcon className='h-4 w-4' aria-hidden='true' />
              </Button>
            </div>

            {mobileSidebar ? (
              <MobileSidebar
                from={from}
                overlayClassName='mt-4 bg-gray-500/10 mx-2 sm:mx-[calc((100%_/_12)_+_16px)]'
              >
                {mobileSidebar}
              </MobileSidebar>
            ) : null}
          </DialogTrigger>
        </div>
      </div>
    </LayoutContext.Provider>
  );
};
