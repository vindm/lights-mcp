import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { useContentItems } from '#/packages/content-items/hooks/useContentItems';
import { ContentItem } from '#/packages/content-items/types/ContentItem';
import { findParentPath } from '#/packages/content-items/utils/orderContentItems';
import { isFolderContentItem } from '#/packages/content-items/utils/type';

export const useOpenFolder = () => {
  const { contentItems, sidebarContentItems } = useContentItems({});
  const firstFolderId = sidebarContentItems?.find((it) => isFolderContentItem(it))?.id;
  const [openedFolders, setOpenedFolders] = useState<Record<string, boolean>>(
    firstFolderId
      ? {
          [firstFolderId]: true
        }
      : {}
  );

  const pathname = usePathname();

  const openFolder = useCallback((id?: string) => {
    if (id) {
      setOpenedFolders((value) => {
        return { ...value, [id]: !value[id] };
      });
    }
  }, []);

  useEffect(() => {
    const match = pathname.match(/\/(report|board)\/([^/]+)/);

    if (match) {
      const id = match[2];
      const parentPath = findParentPath(id, contentItems as ContentItem[]);

      setOpenedFolders((value) => {
        return {
          ...value,
          ...parentPath.reduce((acc: Record<string, boolean>, key) => {
            acc[key] = true;

            return acc;
          }, {})
        };
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return { openFolder, openedFolders };
};
