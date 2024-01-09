import React from 'react';
import { ModalCloseButton, ModalCloseButtonProps } from '#/packages/ui';

export type SidebarCloseButtonProps = ModalCloseButtonProps;

export const SidebarCloseButton: React.FC<SidebarCloseButtonProps> = (props) => (
  <ModalCloseButton {...props} />
);
