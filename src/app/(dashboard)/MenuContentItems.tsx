'use client';

import { useEffect, useRef, useState } from 'react';
import { useOpenFolder } from '#/src/components/ReportMenu/hooks/useOpenFolder';
import { ReportGridList } from '#/src/components/ReportMenu/ReportGridList';
import { ReportMenuHeader } from '#/src/components/ReportMenu/ReportMenuHeader';

export const MenuContentItems: React.FC = () => {
  const menuContentItemsRef = useRef<HTMLDivElement>(null);
  const [displayTopShadow, setDisplayTopShadow] = useState(false);
  const { openedFolders, openFolder } = useOpenFolder();

  useEffect(() => {
    const menuContentItemsElement = menuContentItemsRef.current;

    const handleScroll = () => {
      if (menuContentItemsElement) {
        const scrollTop = menuContentItemsElement.scrollTop;

        setDisplayTopShadow(scrollTop > 0);
      }
    };

    menuContentItemsElement?.addEventListener('scroll', handleScroll);

    return () => {
      menuContentItemsElement?.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div
      className='flex flex-1 flex-col overflow-y-auto scrollbar px-2.5 pb-6'
      ref={menuContentItemsRef}
      data-userflow-id='sidebar-reports'
    >
      <div className={'flex flex-col'}>
        <ReportMenuHeader openFolder={openFolder} />
        <ReportGridList
          displayTopShadow={displayTopShadow}
          openedFolders={openedFolders}
          openFolder={openFolder}
        />
      </div>
    </div>
  );
};
