import { ReactNode } from 'react';

export type ModalSize =
  | 'sm'
  | 'md'
  | 'lg'
  | 'xl'
  | '2xl'
  | '3xl'
  | '4xl'
  | '5xl'
  | '6xl'
  | '10/12'
  | 'full';
export type ModalPosition = 'left' | 'right' | 'top' | 'bottom' | 'center';
export type ModalAnimate = 'zoom' | 'slide' | 'fade';

export interface ModalProps {
  show?: boolean;
  type?: 'announcement';
  size?: ModalSize;
  position?: ModalPosition;
  animate?: ModalAnimate;
  title?: ReactNode;
  subtitle?: ReactNode;
  withClose?: boolean;
  noPadding?: boolean;
  overflowHidden?: boolean;
  wFull?: boolean;
  hFull?: boolean;
  isDismissable?: boolean;
  absoluteHeader?: boolean;
  dialogClassName?: string;
  headerClassName?: string;
  bodyClassName?: string;
  overlayClassName?: string;
  onClose?: () => void;
  children: ReactNode | ReactNode[] | ((opts: { close: () => void }) => ReactNode);
  ariaLabel?: string;
  extraNearCloseButton?: ReactNode;
}
