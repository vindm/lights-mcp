import { useCallback } from 'react';
import { useContentItemsActionsContext } from '#/packages/content-item/components/ContentItemActionsProvider';

export const useOpenFolder = () => {
  const { openedFolders, setOpenedFolders } = useContentItemsActionsContext();

  const openFolder = useCallback(
    (id?: string, forceOpen?: boolean) => {
      if (id) {
        setOpenedFolders?.((value) => {
          return { ...value, [id]: forceOpen ?? !value[id] };
        });
      }
    },
    [setOpenedFolders]
  );

  return { openFolder, openedFolders };
};
