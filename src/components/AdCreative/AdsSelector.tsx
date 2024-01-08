import React, { useEffect, useMemo, useState } from 'react';
import {
  Dropdown,
  DropdownLabel,
  DropdownMenu,
  DropdownMenuKey,
  DropdownMenuSearchField
} from '#/packages/ui';
import { Thumbnail } from '#/src/components/visualizations/Thumbnail';
import { AdCreative } from '#/src/components/AdCreative/types';

export const AdsSelector: React.FC<{
  items?: AdCreative[];
  selected: AdCreative['adId'];
  setSelected: (selected: AdCreative['adId']) => void;
}> = (props) => {
  const { items = [], selected, setSelected } = props;

  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState('');

  const options = items.map((item) => ({
    id: item.adId,
    label: (
      <>
        <Thumbnail className='h-8 w-8 rounded' src={item.thumbnailUrl} />
        <div className={'flex flex-col gap-y-px py-0.5'}>
          <span>{item.adName}</span>
          <span className={'text-xs text-gray-500'}>{item.adId}</span>
        </div>
      </>
    )
  }));

  const hiddenKeys = useMemo(
    () =>
      (items || [])
        .filter((it) => ![it.adName, it.adId].join(' ').match(new RegExp(filter, 'i')))
        .map((it) => it.adId) as DropdownMenuKey[],
    [options, filter]
  );

  const selectedItemIndex = items.findIndex((it) => it.adId === selected);
  const selectedKeys = [selected] as DropdownMenuKey[];

  useEffect(() => {
    if (!selected) {
      setSelected(items[0]?.adId);
    }
  }, [items[0]]);

  return (
    <Dropdown
      size={'sm'}
      open={open}
      withChevron
      color={'tertiary'}
      label={<DropdownLabel prefix={'Ad id'} label={items?.[selectedItemIndex]?.adId} />}
      onOpenChange={setOpen}
    >
      <DropdownMenuSearchField
        autoFocus={open}
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      <DropdownMenu
        selectionMode={'single'}
        selectedKeys={selectedKeys}
        hiddenKeys={hiddenKeys}
        items={options}
        onAction={(selected) => setSelected(selected as string)}
      />
    </Dropdown>
  );
};
