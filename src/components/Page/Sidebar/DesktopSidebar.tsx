'use client';
import React from 'react';
import WorkspaceDropdown from '#/packages/workspace/components/WorkspaceDropdown';
import { NavBackButton } from '#/src/components/Page/Sidebar/BackButton';

export const DesktopSidebar: React.FC<{
  from?: string;
  children?: React.ReactNode;
  toggleSidebar: () => void;
}> = (props) => {
  const { from, children, toggleSidebar } = props;

  return (
    <div className='flex grow flex-col overflow-hidden bg-secondary-100 text-black gap-y-3 [&>div>div>button]:hover:opacity-100 [&>div>div>button:nth-of-type(2)]:hover:pr-10'>
      <div className={'mx-2.5 mt-4 mb-0.5 space-y-2'}>
        <WorkspaceDropdown buttonClassName={'pr-5 transition-all'} toggleSidebar={toggleSidebar} />

        {from ? <NavBackButton to={from} /> : null}
      </div>

      {children}
    </div>
  );
};
