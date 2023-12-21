import React, { ReactNode } from 'react';
import classNames from '#/src/utils/classNames';

export const ModalHeader: React.FC<{ absolute?: boolean; children: ReactNode }> = (props) => {
  const { absolute, ...rest } = props;

  return (
    <div
      className={classNames(
        { 'absolute right-0 top-0': absolute },
        'hidden pt-4 px-4 sm:flex sm:pt-6 sm:px-6 justify-between items-start'
      )}
      {...rest}
    />
  );
};
