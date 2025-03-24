import { Bars3Icon } from '@heroicons/react/24/outline';
import React, { useEffect, useRef, useState } from 'react';
import { DialogTrigger } from 'react-aria-components';
import { Button, classNames, useScrollDirection } from '#/packages/ui';
import WorkspaceDropdown from '#/packages/workspace/components/WorkspaceDropdown';
import { MobileSidebar } from '#/src/components/Page/Sidebar/MobileSidebar';

export const MobileHeader = (props) => {
  const { mobileSidebar, sidebarOpen, setSidebarOpen, from } = props;

  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const scrollDirection = useScrollDirection({ enabled: ready });

  useEffect(() => {
    setReady(Boolean(ref.current && ref.current.innerHeight > 0));
  }, []);

  return (
    <div
      ref={ref}
      className={classNames(
        'lg:hidden sticky z-40 transition-all',
        scrollDirection === 'down' ? '-top-24' : 'top-0',
        'flex h-12 mb-1 px-2 gap-x-4 shrink-0 items-center',
        'bg-secondary-100'
      )}
    >
      <div className='relative flex flex-1 w-fit'>
        <WorkspaceDropdown className='w-fit' buttonClassName='w-fit' />
      </div>

      <div className={'flex justify-end'}>
        <DialogTrigger isOpen={sidebarOpen} onOpenChange={setSidebarOpen}>
          <Button
            key={sidebarOpen ? 'open' : 'close'}
            isActive={sidebarOpen}
            color={'neutral'}
            weight={'ghost'}
            size={'sm'}
            type='button'
            className='p-1 text-gray-700 lg:hidden'
          >
            <span className='sr-only'>Open sidebar</span>
            <Bars3Icon className='h-6 w-6' aria-hidden='true' />
          </Button>

          {mobileSidebar ? <MobileSidebar from={from}>{mobileSidebar}</MobileSidebar> : null}
        </DialogTrigger>
      </div>
    </div>
  );
};
