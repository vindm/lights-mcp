import { IMenuItemsGroup, MenuItems } from '.';

export const matchMenuItem = (label: any, filter: string) => {
  return label && typeof label === 'string'
    ? new RegExp(
        filter
          .replaceAll(' ', '')
          .split('')
          .map((c) => c.replace(/[-[\]{}()*+?.,\\^$|#\s]/, '\\$&'))
          .join('.*'),
        'mi'
      ).test(label)
    : false;
};

export const buildMenuItemGroups = (options: MenuItems): IMenuItemsGroup[] =>
  Object.entries(
    options.reduce(
      (groups, option) => {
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
    collapsible: items[0].collapsible
  }));
