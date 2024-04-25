import { IMenuItemsGroup, MenuItems } from '.';

export const matchMenuItem = (label: any, filter: string) =>
  typeof label === 'string'
    ? label.match(new RegExp(filter.replaceAll(' ', '').split('').join('.*'), 'mi'))
    : false;

export const buildMenuItemGroups = (options: MenuItems): IMenuItemsGroup[] =>
  Object.entries(
    options.reduce(
      (groups, option) => ({
        ...groups,
        [option.group || '']: [...(groups[option.group || ''] || []), option]
      }),
      {} as Record<string, MenuItems>
    )
  ).map(([header, items]) => ({ items, header: header || null }));
