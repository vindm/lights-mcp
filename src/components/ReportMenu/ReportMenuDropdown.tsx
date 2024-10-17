import { EllipsisHorizontalIcon, PlusIcon } from '@heroicons/react/20/solid';
import classNames from 'classnames';
import { Dispatch, SetStateAction } from 'react';
import { useContentItemDropMenu } from '#/packages/content-item/hooks/useContentItemDropMenu';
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
    isContentItemCreating
  } = useContentItemDropMenu({
    isFolder,
    id,
    name
  });

  return (
    <div className='flex ml-auto pr-1 absolute right-0 gap-0.5'>
      <Dropdown
        size={'sm'}
        type={'menu'}
        color={'neutral'}
        weight={'ghost'}
        onOpenChange={setDropOpened}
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
        icon={EllipsisHorizontalIcon}
      >
        <DropdownMenu groups={[dropdownItemGroups[1] || dropdownItemGroups[0]]} />
      </Dropdown>

      {isFolder && (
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
          <DropdownMenu groups={[dropdownItemGroups[0]]} />
        </Dropdown>
      )}
    </div>
  );
};
