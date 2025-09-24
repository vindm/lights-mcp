import { PlusIcon } from '@heroicons/react/20/solid';
import { ChartBarIcon, ViewColumnsIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import { Dispatch, SetStateAction, useCallback } from 'react';
import { ContentItem, isFolderContentItem } from '#/packages/content-item';
import { ContentItemDropMenuItems } from '#/packages/content-item/hooks/useContentItemDropMenu';
import { useCreateContentItems } from '#/packages/content-item/hooks/useCreateContentItems';
import { useCreateReport } from '#/packages/content-item/hooks/useCreateReport';
import { Dropdown, DropdownMenu, classNames } from '#/packages/ui';
import { useOpenFolder } from './hooks/useOpenFolder';

export const ReportMenuDropdownCreateIn: React.FC<{
  id: string;
  dropOpened: boolean;
  setDropOpened: Dispatch<SetStateAction<boolean>>;
}> = ({ id, dropOpened, setDropOpened }) => {
  const navigate = useRouter();
  const { createReport } = useCreateReport();
  const { createContentItem } = useCreateContentItems({
    source: 'board-actions-menu',
    onCreated: useCallback((data: ContentItem) => {
      navigate.push(`/${isFolderContentItem(data) ? 'board' : 'report'}/${data.id}`);
    }, [])
  });
  const { openFolder } = useOpenFolder();
  const folderActionItems = [
    {
      items: [
        {
          id: ContentItemDropMenuItems.CREATE_REPORT,
          'data-testid': 'create-report-in-board',
          icon: ChartBarIcon,
          label: 'Create report',
          onClick: () => {
            openFolder(id, true);
            setDropOpened?.(false);
            createReport(id);
          }
        },
        {
          id: ContentItemDropMenuItems.CREATE_BOARD,
          'data-testid': 'create-subboard-in-board',
          icon: ViewColumnsIcon,
          label: 'Create board',
          onClick: () => {
            openFolder(id, true);
            createContentItem({ isFolder: true, parentId: id });
            setDropOpened?.(false);
          }
        }
      ]
    }
  ];

  return (
    <Dropdown
      size={'sm'}
      type={'menu'}
      color={'neutral'}
      weight={'ghost'}
      onOpenChange={setDropOpened}
      buttonProps={{
        flex: true,
        noBorder: true,
        'data-testid': 'create-board-report-button',
        className: classNames(
          'flex items-center p-0.5 text-gray-500 mr-0.5',
          'sm:opacity-0  sm:group-hover:opacity-100 sm:hover:bg-black/10 text-black',
          dropOpened ? 'sm:opacity-100' : ''
        )
      }}
      icon={PlusIcon}
    >
      <DropdownMenu groups={folderActionItems} />
    </Dropdown>
  );
};
