import React from 'react';
import { ModalHeader, ModalHeaderProps } from '../Modal/ModalHeader';

export type SidebarHeaderProps = ModalHeaderProps;

export const SidebarHeader: React.FC<SidebarHeaderProps> = (props) => <ModalHeader {...props} />;
