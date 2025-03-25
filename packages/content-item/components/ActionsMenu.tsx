import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import { useRef, useState } from 'react';
import { Dropdown, DropdownMenu } from '#/packages/ui';
import { ContentItemDropMenuItems, useContentItemDropMenu } from '../hooks/useContentItemDropMenu';

export const ActionsMenu: React.FC<{
  isFolder: boolean;
  id: string;
  name: string;
  published?: boolean;
  publicKey?: string;
  undo: () => void;
  undoAvailable: boolean;
}> = ({ id, name, isFolder, published, publicKey, undo, undoAvailable }) => {
  const [dropOpened, setDropOpened] = useState(false);
  const currentKey = useRef<string>('');
  const {
    items: dropdownItemGroups,
    isDuplicating,
    isContentItemCreating,
    hiddenKeys,
    isBoardParents,
    setBoardParents
  } = useContentItemDropMenu({
    id,
    name,
    published,
    publicKey,
    isFolder,
    setDropOpened,
    undo,
    undoAvailable
  });

  return (
    <Dropdown
      color={'primary'}
      weight={'ghost'}
      placement={'bottom end'}
      width={'155px'}
      icon={EllipsisHorizontalIcon}
      isLoading={isDuplicating || isContentItemCreating}
      open={dropOpened}
      onOpenChange={(open) => {
        if (open && isBoardParents) {
          setBoardParents(false);
        }

        if (currentKey.current === ContentItemDropMenuItems.MOVE_TO) {
          setDropOpened(true);
          currentKey.current = '';
        } else {
          setDropOpened(open);
        }
      }}
      controlled
      buttonProps={{
        'data-testid': 'content-item-actions-menu'
      }}
    >
      <DropdownMenu
        selectedKeys={[]}
        hiddenKeys={hiddenKeys}
        groups={dropdownItemGroups}
        onAction={(key) => {
          currentKey.current = key.toString();

          if (key.toString() !== ContentItemDropMenuItems.MOVE_TO) {
            setDropOpened(false);
          }
        }}
      />
    </Dropdown>
  );
};
