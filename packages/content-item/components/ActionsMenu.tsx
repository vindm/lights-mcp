import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import { useState } from 'react';
import { Dropdown, DropdownMenu } from '#/packages/ui';
import { useContentItemDropMenu } from '../hooks/useContentItemDropMenu';

export const ActionsMenu: React.FC<{
  isFolder: boolean;
  id: string;
  name: string;
}> = ({ id, name, isFolder }) => {
  const [dropOpened, setDropOpened] = useState(false);

  const {
    items: dropdownItemGroups,
    isDuplicating,
    isContentItemCreating
  } = useContentItemDropMenu({
    id,
    name,
    isFolder
  });

  return (
    <Dropdown
      color={'secondary'}
      weight={'outline'}
      placement={'bottom end'}
      width={'155px'}
      icon={EllipsisHorizontalIcon}
      isLoading={isDuplicating || isContentItemCreating}
      onOpenChange={setDropOpened}
      open={dropOpened}
    >
      <DropdownMenu
        groups={dropdownItemGroups}
        onAction={() => {
          setDropOpened(false);
        }}
      />
    </Dropdown>
  );
};
