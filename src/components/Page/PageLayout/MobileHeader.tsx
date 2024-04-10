import { Bars3Icon } from '@heroicons/react/24/outline';
import React, { useContext } from 'react';
import { DialogTrigger } from 'react-aria-components';
import { Button, classNames, useScrollDirection } from '#/packages/ui';
import { LinkLogo } from '#/src/components/Page/Logo/LinkLogo';
import { LayoutContext } from '#/src/components/Page/PageLayout/PageLayout';
import { MobileSidebar } from '#/src/components/Page/Sidebar/MobileSidebar';

export const MobileHeader = (props) => {
  const { mobileSidebar, from } = props;
  const { sidebarOpen, setSidebarOpen } = useContext(LayoutContext);
  const scrollDirection = useScrollDirection();

  return (
    <div
      className={classNames(
        'lg:hidden sticky z-30 transition-all',
        scrollDirection === 'down' ? '-top-24' : 'top-0',
        'flex h-16 mb-1 px-4 gap-x-4 shrink-0 items-center',
        'bg-neutral-1'
      )}
    >
      <div className='relative flex flex-1'>
        <LinkLogo width={32} />
      </div>

      <div className={'flex justify-end'}>
        <DialogTrigger onOpenChange={setSidebarOpen}>
          <Button
            key={sidebarOpen ? 'open' : 'close'}
            isActive={sidebarOpen}
            color={'neutral'}
            weight={'ghost'}
            size={'sm'}
            type='button'
            className='p-1 text-gray-700 lg:hidden'
          >
            <span className='sr-only'>Open sidebar </span>
            <Bars3Icon className='h-6 w-6' aria-hidden='true' />
          </Button>

          {mobileSidebar ? <MobileSidebar from={from}>{mobileSidebar}</MobileSidebar> : null}
        </DialogTrigger>
      </div>
    </div>
  );
};
