import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import classNames from 'classnames';
import { Dispatch, SetStateAction, useRef } from 'react';
import {
  ContentItemDropMenuItems,
  useContentItemDropMenu
} from '#/packages/content-item/hooks/useContentItemDropMenu';
import { Dropdown, DropdownMenu } from '#/packages/ui';

export const ReportMenuDropdown: React.FC<{
  isFolder: boolean;
  id: string;
  name: string;
  dropOpened: boolean;
  setDropOpened: Dispatch<SetStateAction<boolean>>;
}> = ({ isFolder, id, name, dropOpened, setDropOpened }) => {
  const {
    items: dropdownItemGroups,
    isDuplicating,
    isContentItemCreating,
    hiddenKeys,
    isBoardParents,
    setBoardParents
  } = useContentItemDropMenu({
    isFolder,
    id,
    name,
    setDropOpened
  });
  const currentKey = useRef<string>('');

  return (
    <Dropdown
      size={'sm'}
      type={'menu'}
      color={'neutral'}
      weight={'ghost'}
      open={dropOpened}
      onOpenChange={(open) => {
        console.log({ open });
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
      isLoading={isDuplicating || isContentItemCreating}
      buttonProps={{
        flex: true,
        noBorder: true,
        'data-testid': 'board-action-button',
        className: classNames(
          'flex items-center p-0.5 text-gray-500',
          'sm:opacity-0  sm:group-hover:opacity-100',
          dropOpened ? 'sm:opacity-100' : ''
        )
      }}
      controlled
      icon={EllipsisHorizontalIcon}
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
