import React from 'react';
import { classNames } from '#/packages/ui';
import { LogoImg } from '../Logo/LogoImg';

export const LogoFooter: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div
      className={classNames(
        'flex items-center justify-center w-full border-t border-dark-100 pt-6 px-12 mt-2',
        className
      )}
    >
      <LogoImg width={16} className='opacity-50' />
    </div>
  );
};
