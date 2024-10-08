import { useCallback, useMemo } from 'react';
import { Key } from 'react-aria-components';
import { useContentItems } from '#/packages/content-items/hooks/useContentItems';
import { usePublicContentItems } from '#/packages/content-items/hooks/usePublicContentItems';
import { useContentItemByPublicKeyQuery } from '#/packages/content-items/queries/useContentItemByPublicKeyQuery';
import { ContentItem } from '#/packages/content-items/types/ContentItem';
import { isTempContentItem } from '#/packages/content-items/utils/type';

export const useCollectionItems = (props: {
  id: ContentItem['id'];
  publicMode?: boolean;
  publicChildren?: string[];
}): {
  item: ContentItem;
  items: Key[];
  getItemData: (id: Key) => ContentItem | undefined;
} => {
  const { id, publicMode, publicChildren: initialPublicChildren } = props;

  const { contentItemsMap } = useContentItems({});
  const privateItem = contentItemsMap.get(id);
  const privateChildren = privateItem?.children || [];
  const getPrivateItemData = useCallback((id: Key) => contentItemsMap.get(id), [contentItemsMap]);

  const { data: publicItemData } = useContentItemByPublicKeyQuery(id, Boolean(publicMode));
  const publicItem = publicItemData?.item;
  const publicContentItems = usePublicContentItems(publicItem, initialPublicChildren);
  const publicChildren = useMemo(
    () =>
      publicContentItems?.length
        ? publicContentItems.map((item) => item.id)
        : initialPublicChildren,
    [publicContentItems, initialPublicChildren]
  );
  const publicContentItemsMap = useMemo(
    () => new Map(publicContentItems.map((item) => [item.id, item])),
    [publicContentItems]
  );
  const publicContentItemsByKeyMap = useMemo(
    () => new Map(publicContentItems.map((item) => [item.publicKey, item])),
    [publicContentItems]
  );
  const getPublicItemData = useCallback(
    (id: Key) =>
      id === publicItem?.id
        ? publicItem
        : publicContentItemsMap.get(id as ContentItem['id']) ||
          publicContentItemsByKeyMap.get(id as ContentItem['publicKey']),
    [publicContentItemsMap, publicContentItemsByKeyMap, publicItem]
  );

  const item = publicMode ? publicItem : privateItem;
  const children = publicMode ? publicChildren : privateChildren;
  const getData = publicMode ? getPublicItemData : getPrivateItemData;

  const items = useMemo(
    () =>
      Array.from(new Set(children)).filter((key) => {
        if (!publicContentItems?.length) {
          return true;
        }

        const data = getData(key);
        return data && !isTempContentItem(data);
      }),
    [children, getData]
  );

  return {
    item,
    items,
    getItemData: getData
  };
};
