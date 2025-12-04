'use client';

import { useQueries } from '@tanstack/react-query';
import React from 'react';
import {
  getContentItemByPublicKeyQueryKey,
  isPublicKeyValid
} from '#/packages/content-item/queries/useContentItemByPublicKeyQuery';
import {
  ContentItemQueryKey,
  getContentItemQueryUrl
} from '#/packages/content-item/queries/useContentItemQuery';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { CollectionFolders } from '#/src/components/Collection/CollectionFolders';
import { CollectionReports } from '#/src/components/Collection/CollectionReports';
import { useCollectionItems } from '#/src/components/Collection/useCollectionItems';
import { useCollectionLayout } from '#/src/components/Collection/useCollectionLayout';
import httpClient from '#/src/libs/api/backendHttpClient';

export const Collection: React.FC<{
  id: ContentItem['id'];
  publicMode?: boolean;
  publicChildren?: string[];
  disableUI?: boolean;
}> = (props) => {
  const { id, publicMode, publicChildren, disableUI } = props;

  const {
    item,
    items: preItems,
    getItemData
  } = useCollectionItems({ id, publicMode, publicChildren });
  const { layout: collectionLayout, handleLayoutChange } = useCollectionLayout(
    item?.id,
    item?.specs
  );

  const queries = useQueries({
    queries: preItems.map(([key, temp]) => ({
      queryKey: getContentItemByPublicKeyQueryKey(key.toString()),
      queryFn: ({ queryKey }: { queryKey: ContentItemQueryKey }) => {
        if (temp) {
          return null;
        }

        return httpClient.get(getContentItemQueryUrl(queryKey[1]));
      },
      enabled: publicMode && isPublicKeyValid(key.toString())
    }))
  });

  const items = disableUI ? [preItems[0][0]] : preItems.map((i) => i[0]);
  const layout = disableUI ? [collectionLayout[0]] : collectionLayout;

  const forceShowPublicStatus = items.some((id) => getItemData(id)?.published !== item?.published);
  const isTemp = items.some((id) => getItemData(id)?.temp);

  const isLoading = queries.some((query) => query.isLoading);

  return (
    <div className={'flex flex-col gap-8 mb-6'}>
      {items?.length || isLoading ? (
        <CollectionReports
          boardId={id}
          items={items as ContentItem['id'][]}
          layout={layout}
          publicMode={publicMode}
          isLoading={isLoading}
          isTemp={isTemp}
          forceShowPublicStatus={forceShowPublicStatus}
          getItemData={getItemData}
          onLayoutChange={handleLayoutChange}
        />
      ) : null}
      {!disableUI && (
        <CollectionFolders
          items={items as ContentItem['id'][]}
          getItemData={getItemData}
          forceShowPublicStatus={forceShowPublicStatus}
          publicMode={publicMode}
          boardId={id}
        />
      )}
    </div>
  );
};
