import {
  DocumentChartBarIcon,
  FolderIcon,
  PencilSquareIcon,
  TrashIcon
} from '@heroicons/react/24/outline';
import { useMemo } from 'react';
import { IMenuItemsGroup } from '#/packages/ui';

export const useReportDropMenu = (data) => {
  return useMemo(() => {
    if (!data) {
      return [];
    }

    return [
      data.isFolder && {
        items: [
          {
            id: 'create report',
            icon: DocumentChartBarIcon,
            label: 'New report',
            onClick: () => {
              data?.actions.addItem(false);
            }
          },
          {
            id: 'create folder',
            icon: FolderIcon,
            label: 'New folder',
            onClick: () => {
              data?.actions.addItem(true);
            }
          }
        ]
      },
      {
        items: [
          {
            id: 'rename',
            icon: PencilSquareIcon,
            label: 'Rename',
            onClick: () => {
              data?.actions.openRenameModal();
            }
          },
          {
            id: 'delete',
            icon: TrashIcon,
            label: 'Delete',
            onClick: () => {
              data?.actions.openDeleteModal();
            }
          }
        ]
      }
    ].filter(Boolean);
  }, [data]) as IMenuItemsGroup[];
};
