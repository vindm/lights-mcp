'use client';
import React from 'react';
import { classNames } from '#/packages/ui/src/utils';
import WorkspaceDropdown from '#/packages/workspace/components/WorkspaceDropdown';
import { NavBackButton } from '#/src/components/Page/Sidebar/BackButton';

export const DesktopSidebar: React.FC<{
  from?: string;
  children?: React.ReactNode;
  toggleSidebar: () => void;
  className?: string;
}> = (props) => {
  const { from, children, toggleSidebar, className } = props;

  return (
    <div
      className={classNames(
        'flex grow flex-col overflow-hidden bg-secondary-100 text-black gap-y-3 border-r border-secondary-400 [&>div>div>button]:hover:opacity-100 [&>div>div>div>button]:hover:pr-10',
        className
      )}
    >
      <div className={'mx-2.5 mt-4 mb-0.5 space-y-2'}>
        <WorkspaceDropdown buttonClassName={'pr-5 transition-all'} toggleSidebar={toggleSidebar} />

        {from ? <NavBackButton to={from} /> : null}
      </div>

      {children}
    </div>
  );
};
