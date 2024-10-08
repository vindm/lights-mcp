'use client';
import React from 'react';
import { SidebarBody } from './SidebarBody';
import { SidebarCloseButton } from './SidebarCloseButton';
import { SidebarContainer } from './SidebarContainer';
import { SidebarDialog } from './SidebarDialog';
import { SidebarHeader } from './SidebarHeader';
import { SidebarHeading } from './SidebarHeading';
import { SidebarOverlay } from './SidebarOverlay';
import { SidebarResizeHandler } from './SidebarResizeHandler';
import { ModalProps } from '../Modal/types';

export interface SidebarProps extends ModalProps {
  resizeStateStorageKey?: string;
  width?: string;
  isResizing?: boolean;
  onResize?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = (props) => {
  const {
    show,
    title,
    animate = 'slide',
    position = 'right',
    isDismissable = true,
    width = '300px',
    withClose,
    isResizing,
    children,
    onClose,
    onResize
  } = props;

  return (
    <SidebarOverlay
      isOpen={show}
      isDismissable={isDismissable}
      onOpenChange={(isOpen) => !isOpen && onClose()}
    >
      <SidebarContainer width={width} position={position} animate={animate}>
        <SidebarDialog>
          {({ close }) => (
            <>
              {title || withClose ? (
                <SidebarHeader>
                  {title ? <SidebarHeading>{title}</SidebarHeading> : null}
                  {withClose ? <SidebarCloseButton onPress={close} /> : null}
                </SidebarHeader>
              ) : null}

              <SidebarBody>{children}</SidebarBody>

              {onResize ? (
                <SidebarResizeHandler isResizing={isResizing} onPointrDown={onResize} />
              ) : null}
            </>
          )}
        </SidebarDialog>
      </SidebarContainer>
    </SidebarOverlay>
  );
};

export default Sidebar;
