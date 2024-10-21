import { PlusIcon } from '@heroicons/react/20/solid';
import { Dispatch, SetStateAction } from 'react';
import { useContentItemDropMenu } from '#/packages/content-item/hooks/useContentItemDropMenu';
import { Dropdown, DropdownMenu, classNames } from '#/packages/ui';

export const ReportMenuDropdownCreateIn: React.FC<{
  id: string;
  name: string;
  dropOpened: boolean;
  setDropOpened: Dispatch<SetStateAction<boolean>>;
}> = ({ id, name, dropOpened, setDropOpened }) => {
  const { folderActionItems } = useContentItemDropMenu({
    isFolder: true,
    id,
    name,
    setDropOpened
  });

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
          'sm:opacity-0  sm:group-hover:opacity-100',
          dropOpened ? 'sm:opacity-100' : ''
        )
      }}
      icon={PlusIcon}
    >
      <DropdownMenu groups={folderActionItems} />
    </Dropdown>
  );
};
