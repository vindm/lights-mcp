import { useCallback, useContext } from 'react';
import { LayoutContext } from '../../Page/PageLayout/PageLayout';

export const useOpenFolder = () => {
  const { openedFolders, setOpenedFolders } = useContext(LayoutContext) || {};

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
