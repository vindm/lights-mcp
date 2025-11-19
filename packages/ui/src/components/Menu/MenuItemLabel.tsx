import React, { memo } from 'react';
import { MenuItemProps } from '#/packages/ui';

export const MenuItemLabel: React.FC<MenuItemProps> = memo((props) => {
  const { item } = props;

  return (
    <div className='flex justify-start w-full overflow-x-hidden'>
      <div className='flex flex-col flex-1 items-start overflow-x-hidden'>
        {typeof item.label === 'string' ? (
          <span className={'truncate'}>{item.label}</span>
        ) : (
          item.label
        )}
        {item.description ? (
          <div className='text-xs text-gray-500 leading-snug whitespace-normal break-words'>
            {item.description}
          </div>
        ) : null}
      </div>
      {item.extra}
    </div>
  );
});
