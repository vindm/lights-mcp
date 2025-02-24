import React from 'react';
import {
  ModalOverlayProps,
  SidebarContainer,
  SidebarDialog,
  SidebarOverlay,
  classNames as cn
} from '#/packages/ui';
import { NavBackButton } from '#/src/components/Page/Sidebar/BackButton';

export const MobileSidebar: React.FC<{
  from?: string;
  children: React.ReactNode;
  overlayClassName?: ModalOverlayProps['className'];
  dialogClassName?: ModalOverlayProps['className'];
}> = (props) => {
  const { from, overlayClassName, dialogClassName } = props;

  return (
    <SidebarOverlay isDismissable className={cn('top-12', overlayClassName)}>
      <SidebarContainer
        wFull
        position={'top'}
        className={'max-h-[calc(100vh-10rem)] left-0 -translate-x-0'}
      >
        <SidebarDialog className={cn('bg-secondary-100 flex flex-col', dialogClassName)}>
          <div className='flex flex-col gap-y-6 overflow-y-auto pb-2 pt-2 h-full'>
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
