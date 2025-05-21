import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import dynamic from 'next/dynamic';
import React, { useRef, useState } from 'react';
import { Dropdown, Spinner } from '#/packages/ui';
import { ContentItemDropMenuItems, useContentItemDropMenu } from '../hooks/useContentItemDropMenu';

const LazyActionsDropdownMenu = dynamic(
  () => import('#/packages/content-item/components/ActionsDropdownMenu'),
  {
    loading: () => <Spinner size={'small'} className={'m-4'} />
  }
);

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
    isDuplicating,
    isContentItemCreating,
    hiddenKeys,
    isBoardParents,
    setBoardParents,
    duplicateContentItemMutate,
    setActionAndContentItem
  } = useContentItemDropMenu({
    id,
    setDropOpened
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
      <LazyActionsDropdownMenu
        isFolder={isFolder}
        id={id}
        published={published}
        publicKey={publicKey}
        name={name}
        setDropOpened={setDropOpened}
        undo={undo}
        undoAvailable={undoAvailable}
        duplicateContentItemMutate={duplicateContentItemMutate}
        setActionAndContentItem={setActionAndContentItem}
        selectedKeys={[]}
        hiddenKeys={hiddenKeys}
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
