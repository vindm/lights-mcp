import React, { ReactNode } from 'react';
import { classNames } from '../../utils/classNames';

export interface ModalBodyProps {
  noPadding?: boolean;
  children: ReactNode;
}

export const ModalBody: React.FC<ModalBodyProps> = (props) => {
  const { noPadding, ...rest } = props;
  return (
    <div
      className={classNames(
        'flex flex-col flex-1 w-full',
        noPadding ? '' : 'px-4 pb-4 pt-5 sm:pt-4 sm:pb-6 sm:px-6'
      )}
      {...rest}
    />
  );
};
