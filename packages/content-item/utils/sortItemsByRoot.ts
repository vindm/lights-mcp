import { ContentItem } from '../types/ContentItem';

export const sortItemsByRoot = (root?: string[], items?: ContentItem[]) => {
  if (!root || !items) {
    return [];
  }

  const itemsMap = new Map<ContentItem['id'], ContentItem>(items.map((item) => [item.id, item]));

  const sidebarItems: ContentItem[] = [];
  const addedIds = new Set();

  const digChildren = (children: string[]) => {
    children.forEach((childId) => {
      const childItem = itemsMap.get(childId);

      if (childItem && !addedIds.has(childId)) {
        sidebarItems.push(childItem);
        addedIds.add(childId);

        digChildren(childItem.children);
      }
    });
  };

  root.forEach((id) => {
    const item = itemsMap.get(id);

    if (item && !addedIds.has(id)) {
      sidebarItems.push(item);
      addedIds.add(id);

      digChildren(item.children);
    }
  });

  return sidebarItems;
};
