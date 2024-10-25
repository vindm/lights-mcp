import { ChevronDownIcon } from '@heroicons/react/20/solid';
import React from 'react';
import { classNames } from '#/packages/ui';
import { MenuItemButton, MenuItemContainer } from '#/packages/ui/src/components/Menu/MenuItem';

export const ShowMoreMenuItem = (props) => {
  const { onClick, limit, total } = props;

  return (
    <MenuItemContainer isDisabled closeOnSelect={false}>
      <MenuItemButton
        onClick={onClick}
        weight={'solid'}
        noBorder
        className={
          'justify-between bg-gray-100 bg-opacity-25 hover:bg-opacity-50 hover:text-black text-[10px] font-semibold py-1.5 my-0.5 text-black'
        }
      >
        <div className={'flex items-center gap-2'}>
          <span>{limit === -1 ? 'Show less' : `Show more (${total - limit})`}</span>
        </div>
        <ChevronDownIcon
          className={classNames(
            'w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 group-hover:text-gray-500',
            limit === -1 ? '-rotate-180' : ''
          )}
        />
      </MenuItemButton>
    </MenuItemContainer>
  );
};
