'use client';

import { useQueries } from '@tanstack/react-query';
import React from 'react';
import { getContentItemByPublicKeyQueryKey } from '#/packages/content-item/queries/useContentItemByPublicKeyQuery';
import {
  ContentItemQueryKey,
  getContentItemQueryUrl
} from '#/packages/content-item/queries/useContentItemQuery';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import httpClient from '#/src/api/backendHttpClient';
import { CollectionFolders } from '#/src/components/Collection/CollectionFolders';
import { CollectionReports } from '#/src/components/Collection/CollectionReports';
import { useCollectionItems } from '#/src/components/Collection/useCollectionItems';
import { useCollectionLayout } from '#/src/components/Collection/useCollectionLayout';

export const Collection: React.FC<{
  id: ContentItem['id'];
  publicMode?: boolean;
  publicChildren?: string[];
  disableUI?: boolean;
}> = (props) => {
  const { id, publicMode, publicChildren, disableUI } = props;

  const { item, items, getItemData } = useCollectionItems({ id, publicMode, publicChildren });
  const { layout, handleLayoutChange } = useCollectionLayout(item?.id, item?.specs);

  const queries = useQueries({
    queries: items.map((key) => ({
      queryKey: getContentItemByPublicKeyQueryKey(key.toString()),
      queryFn: ({ queryKey }: { queryKey: ContentItemQueryKey }) =>
        httpClient.get(getContentItemQueryUrl(queryKey[1])),
      enabled: publicMode
    }))
  });

  const forceShowPublicStatus = items.some((id) => getItemData(id)?.published !== item?.published);
  const isTemp = items.some((id) => getItemData(id)?.temp);

  const isLoading = queries.some((query) => query.isLoading);

  return (
    <div className={'flex flex-col gap-8'}>
      {items?.length || isLoading ? (
        <CollectionReports
          boardId={id}
          items={
            (disableUI ? [...layout[0].cells.map((cell) => cell.id)] : items) as ContentItem['id'][]
          }
          layout={disableUI ? [layout[0], layout[1]] : layout}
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
        />
      )}
    </div>
  );
};
