import React from 'react';
import { SidebarContainer, SidebarDialog, SidebarOverlay } from '#/packages/ui';
import { NavBackButton } from '#/src/components/Page/Sidebar/BackButton';
import { SupersidePromo } from './SupersidePromo/SupersidePromo';

export const MobileSidebar: React.FC<{
  from?: string;
  children: React.ReactNode;
}> = (props) => {
  const { from } = props;

  return (
    <SidebarOverlay isDismissable className={'top-16'}>
      <SidebarContainer
        wFull
        position={'top'}
        className={'max-h-[calc(100vh-10rem)] left-0 -translate-x-0'}
      >
        <SidebarDialog className='bg-neutral-1 flex flex-col'>
          <div className='flex flex-col gap-y-6 overflow-y-auto pb-2 pt-2 h-full'>
            {from ? (
              <div className={'px-5'}>
                <NavBackButton to={from} />
              </div>
            ) : null}
            {props.children}
          </div>

          <div className='mx-6 mb-4 min-h-fit'>
            <SupersidePromo />
          </div>
        </SidebarDialog>
      </SidebarContainer>
    </SidebarOverlay>
  );
};
