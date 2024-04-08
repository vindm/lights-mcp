import { ArrowLeftIcon } from '@heroicons/react/20/solid';
import React from 'react';
import { SidebarContainer, SidebarDialog, SidebarOverlay } from '#/packages/ui';
import { NavButton } from '#/src/components/NavButton';
import Logo from '../../assets/logo.svg';

export const MobileSidebar: React.FC<{
  from?: string;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  children: React.ReactNode;
}> = (props) => {
  const { from, sidebarOpen, setSidebarOpen } = props;

  console.log(from);

  return (
    <SidebarOverlay
      isOpen={sidebarOpen}
      isDismissable
      onOpenChange={(isOpen) => !isOpen && setSidebarOpen(false)}
    >
      <SidebarContainer>
        <SidebarDialog className='bg-neutral-1'>
          <div className='flex grow flex-col gap-y-6 overflow-y-auto pb-4 h-full'>
            <div className='flex h-6 shrink-0 items-center mx-4 mt-5'>
              {from ? (
                <NavButton
                  size={'lg'}
                  wFull
                  color={'neutral'}
                  weight={'ghost'}
                  noBorder
                  shallow
                  to={from}
                  icon={ArrowLeftIcon}
                >
                  Back
                </NavButton>
              ) : (
                <a href={'/'}>
                  <img className='h-8 w-auto' src={Logo.src} alt='Your Company' />
                </a>
              )}
            </div>
            {props.children}
          </div>
        </SidebarDialog>
      </SidebarContainer>
    </SidebarOverlay>
  );
};
