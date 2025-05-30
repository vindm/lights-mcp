import React, { memo } from 'react';
import { MenuItemInfo, MenuItemProps } from '#/packages/ui';

export const MenuItemActions: React.FC<MenuItemProps> = memo((props) => {
  const { item } = props;

  return (
    <div className={'flex gap-1 items-center overflow-x-hidden absolute right-0 z-10 h-8 px-1'}>
      <MenuItemInfo item={item} />
      {item.actions}
    </div>
  );
});
