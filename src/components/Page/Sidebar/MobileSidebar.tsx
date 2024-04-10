import React from 'react';
import { SidebarContainer, SidebarDialog, SidebarOverlay } from '#/packages/ui';
import { NavBackButton } from '#/src/components/Page/Sidebar/BackButton';

export const MobileSidebar: React.FC<{
  from?: string;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  children: React.ReactNode;
}> = (props) => {
  const { from } = props;

  return (
    <SidebarOverlay isDismissable className={'top-16'}>
      <SidebarContainer
        width={'100%'}
        position={'top'}
        className={'max-h-[calc(100vh-8rem)] left-0 -translate-x-0'}
      >
        <SidebarDialog className='bg-neutral-1'>
          <div className='flex grow flex-col gap-y-6 overflow-y-auto pb-4 pt-2 h-full'>
            {from ? (
              <div className={'px-5'}>
                <NavBackButton to={from} />
              </div>
            ) : null}
            {props.children}
          </div>
        </SidebarDialog>
      </SidebarContainer>
    </SidebarOverlay>
  );
};
