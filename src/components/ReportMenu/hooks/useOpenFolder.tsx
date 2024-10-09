import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { findParentPath } from '#/packages/content-item/utils/orderContentItems';
import { isFolderContentItem } from '#/packages/content-item/utils/type';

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

  const openFolder = useCallback((id?: string, forceOpen?: boolean) => {
    if (id) {
      setOpenedFolders((value) => {
        return { ...value, [id]: forceOpen ?? !value[id] };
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
