import React, { useEffect, useMemo, useState } from 'react';
import {
  MenuKey,
  Dropdown,
  DropdownLabel,
  DropdownMenu,
  DropdownMenuSearchField
} from '#/packages/ui';
import { Thumbnail } from '#/src/components/Thumbnail';
import { AdCreative } from '#/src/types/AdCreative';

export const AdsSelector: React.FC<{
  items?: AdCreative[];
  selected?: AdCreative['adId'];
  setSelected: (selected: AdCreative['adId']) => void;
}> = (props) => {
  const { items = [], selected, setSelected } = props;

  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState('');

  const options = items.map((item) => ({
    id: item.adId,
    label: (
      <div className={'flex items-center gap-x-2 pr-8'}>
        <Thumbnail className='h-8 w-8 rounded' src={item.thumbnailUrl} />
        <div className={'flex flex-col gap-y-px py-0.5 items-start'}>
          <span>{item.adName}</span>
          <span className={'text-xs text-gray-500'}>{item.adId}</span>
        </div>
      </div>
    )
  }));

  const hiddenKeys = useMemo(
    () =>
      (items || [])
        .filter((it) => ![it.adName, it.adId].join(' ').match(new RegExp(filter, 'i')))
        .map((it) => it.adId) as MenuKey[],
    [options, filter]
  );

  const selectedItemIndex = items.findIndex((it) => it.adId === selected);
  const selectedKeys = [selected] as MenuKey[];

  useEffect(() => {
    if (!selected) {
      setSelected(items[0]?.adId);
    }
  }, [items[0]]);

  return (
    <Dropdown
      type={'menu'}
      size={'sm'}
      color={'tertiary'}
      open={open}
      withChevron
      label={<DropdownLabel prefix={'Ad id'} label={items?.[selectedItemIndex]?.adId} />}
      onOpenChange={setOpen}
    >
      <DropdownMenuSearchField
        autoFocus={open}
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      <DropdownMenu
        items={options}
        selectionMode={'single'}
        selectedKeys={selectedKeys}
        hiddenKeys={hiddenKeys}
        onAction={(selected) => setSelected(selected as AdCreative['adId'])}
      />
    </Dropdown>
  );
};
