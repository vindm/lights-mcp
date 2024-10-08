import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useCreateContentItems } from '#/packages/content-items/hooks/useCreateContentItems';
import { isFolderContentItem } from '#/packages/content-items/utils/type';
import { Dropdown, DropdownMenu } from '#/packages/ui';
import { useContentItemDropMenu } from '../hooks/useContentItemDropMenu';

export const ActionsMenu: React.FC<{
  isFolder: boolean;
  id: string;
  name: string;
}> = ({ id, name, isFolder }) => {
  const navigate = useRouter();
  const [dropOpened, setDropOpened] = useState(false);
  const { createContentItem, isContentItemCreating } = useCreateContentItems({
    onCreated: (data) => {
      navigate.push(`/${isFolderContentItem(data) ? 'board' : 'report'}/${data.id}`);
    }
  });

  const { items: dropdownItemGroups, isDuplicating } = useContentItemDropMenu({
    id,
    name,
    isFolder,
    createContentItem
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
