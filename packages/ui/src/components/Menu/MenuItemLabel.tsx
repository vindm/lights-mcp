import React, { memo } from 'react';
import { MenuItemProps } from '#/packages/ui';

export const MenuItemLabel: React.FC<MenuItemProps> = memo((props) => {
  const { item } = props;

  return (
    <div className={'flex flex-1 justify-start items-center overflow-x-hidden '}>
      {typeof item.label === 'string' ? (
        <span className={'truncate'}>{item.label}</span>
      ) : (
        item.label
      )}

      {item.extra}
    </div>
  );
});
