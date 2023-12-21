import React, { ReactNode } from 'react';
import classNames from '#/src/utils/classNames';

export const ModalBody: React.FC<{ noPadding?: boolean; children: ReactNode }> = (props) => {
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
