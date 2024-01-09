import React from 'react';
import { SidebarContainer, SidebarDialog, SidebarOverlay } from '#/packages/ui';
import Logo from '../../assets/logo.svg';

export const MobileSidebar: React.FC<{
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  children: React.ReactNode;
}> = (props) => {
  const { sidebarOpen, setSidebarOpen } = props;

  return (
    <SidebarOverlay
      isOpen={sidebarOpen}
      isDismissable
      onOpenChange={(isOpen) => !isOpen && setSidebarOpen(false)}
    >
      <SidebarContainer>
        <SidebarDialog className='bg-neutral-1'>
          <div className='flex grow flex-col gap-y-6 overflow-y-auto pb-4 h-full'>
            <div className='flex h-6 shrink-0 items-center mx-6 mt-10'>
              <a href={'/'}>
                <img className='h-8 w-auto' src={Logo.src} alt='Your Company' />
              </a>
            </div>
            {props.children}
          </div>
        </SidebarDialog>
      </SidebarContainer>
    </SidebarOverlay>
  );
};
