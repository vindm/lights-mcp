import { ReactNode } from 'react';
import { IMenuItem, IMenuItemsGroup, MenuItems, MenuItemsGroup } from '.';

export const matchMenuItem = (label?: string | ReactNode | null, filter?: string) => {
  return label && typeof label === 'string'
    ? new RegExp(
        filter
          ?.replaceAll(' ', '')
          .split('')
          .map((c) => c.replace(/[-[\]{}()*+?.,\\^$|#\s]/, '\\$&'))
          .join('.*') as string,
        'mi'
      ).test(label)
    : false;
};

export const buildMenuItemGroups = (options: MenuItems): IMenuItemsGroup[] =>
  Object.entries(
    options.reduce(
      (groups, _option) => {
        const option = _option as IMenuItem;
        return {
          ...groups,
          [option.group || '']: [...(groups[option.group || ''] || []), option]
        };
      },
      {} as Record<string, MenuItems>
    )
  ).map(([header, items]) => ({
    items,
    header: header || null,
    collapsible: (items[0] as IMenuItem).collapsible
  }));

export const shouldGroupHasSeparator = (group: MenuItemsGroup, i: number) =>
  i !== 0 && !group.header && !group.hidden && group.separator !== null;
