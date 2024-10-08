import { usePathname } from 'next/navigation';
import { Dispatch, SetStateAction, useCallback, useEffect, useRef, useState } from 'react';
import { useContentItems } from '#/packages/content-items/hooks/useContentItems';
import { findParentPath } from '#/packages/content-items/utils/orderContentItems';

export const useScrollToContentItem = ({ id }: { id: string }) => {
  const [isActive, setActive] = useState(false);
  const gridListItemRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const activePath = `/report/${id}` === pathname || `/board/${id}` === pathname;

    setActive(activePath);

    if (activePath) {
      setTimeout(() => {
        gridListItemRef?.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
          inline: 'nearest'
        });
      }, 0);
    }
  }, [id, pathname]);

  return { isActive, gridListItemRef };
};
