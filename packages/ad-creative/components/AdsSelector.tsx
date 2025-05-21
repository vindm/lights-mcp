import React, { useEffect, useMemo, useState } from 'react';
import { AdCreative } from '#/packages/ad-creative/types/AdCreative';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import {
  Dropdown,
  DropdownLabel,
  DropdownMenu,
  DropdownMenuSearchField,
  MenuKey
} from '#/packages/ui';
import { useMenuSearch } from '#/packages/ui/src/components/Menu/MenuSearch/useMenuSearch';
import { Thumbnail } from '#/src/components/Thumbnail';

export const AdsSelector: React.FC<{
  idAttr: string;
  items?: AdCreative[];
  selected?: AdCreative['adId'];
  setSelected: (selected: AdCreative['adId']) => void;
}> = (props) => {
  const { items = [], idAttr = Breakdown.AD_ID, selected, setSelected } = props;

  const [open, setOpen] = useState(false);

  const options = useMemo(
    () =>
      items.map((item) => ({
        id: item[idAttr],
        searchKey: [item.adName, item[idAttr]].join(' '),
        label: (
          <div className={'flex items-center gap-x-2 pr-8'}>
            <Thumbnail
              alt={`${item.adName} thumbnail`}
              className='h-8 w-8 rounded'
              height={32}
              width={32}
              src={item.thumbnailUrl}
            />
            <div className={'flex flex-col gap-y-px py-0.5 items-start'}>
              <span>{item.adName}</span>
              <span className={'text-xs text-gray-500'}>{item[idAttr]}</span>
            </div>
          </div>
        )
      })),
    [items]
  );

  const { filter, filteredKeys, onFilterChange, sort } = useMenuSearch<{
    id: any;
    searchKey: string;
    label: React.JSX.Element;
  }>(options);

  const selectedItemIndex = items.findIndex((it) => it[idAttr] === selected);
  const selectedKeys = [selected] as MenuKey[];

  useEffect(() => {
    if (!selected) {
      setSelected(items[0]?.[idAttr]);
    }
  }, [items[0]]);

  return (
    <Dropdown
      type={'menu'}
      size={'sm'}
      color={'white'}
      weight='outline'
      open={open}
      withChevron
      label={<DropdownLabel prefix={'Ad id'} label={items?.[selectedItemIndex]?.[idAttr]} />}
      onOpenChange={setOpen}
    >
      <DropdownMenuSearchField
        autoFocus={open}
        value={filter}
        onChange={(e) => onFilterChange(e.target.value)}
      />
      <DropdownMenu
        items={options}
        selectionMode={'single'}
        selectedKeys={selectedKeys}
        hiddenKeys={filteredKeys}
        onAction={(selected) => setSelected(selected as AdCreative['adId'])}
        sortFn={sort}
      />
    </Dropdown>
  );
};
