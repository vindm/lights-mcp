import { ViewColumnsIcon } from '@heroicons/react/24/outline';
import React, { memo } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { UNTITLED_BOARD } from '#/packages/content-item';
import { useContentItemByPublicKeyQuery } from '#/packages/content-item/queries/useContentItemByPublicKeyQuery';
import { ContentItem, ContentItemType } from '#/packages/content-item/types/ContentItem';
import { CollectionDescription } from '#/src/components/Collection/CollectionDescription';
import { CollectionPreview } from '#/src/components/Collection/CollectionPreview';
import { LatestContentListItem } from '#/src/components/LatestBoards/LatestContentListItem';

export const LatestBoard: React.FC<
  Pick<
    ContentItem,
    | 'id'
    | 'name'
    | 'description'
    | 'children'
    | 'specs'
    | 'updatedAt'
    | 'createdAt'
    | 'publicKey'
    | 'parentId'
  > & { className?: string; onClick?: () => void; publicMode?: boolean }
> = memo(
  ({
    id,
    name,
    description,
    specs,
    updatedAt,
    createdAt,
    children,
    className,
    publicKey,
    publicMode,
    parentId,
    ...rest
  }) => {
    const analytics = useAnalytics();

    const { data: boardData } = useContentItemByPublicKeyQuery(publicKey);
    const url = publicMode ? `/${publicKey}?pid=${parentId}` : `/board/${id}`;

    return (
      <LatestContentListItem
        key={id}
        id={id}
        name={name?.trim() || UNTITLED_BOARD}
        description={<CollectionDescription description={description} children={children} />}
        updatedAt={updatedAt}
        createdAt={createdAt}
        to={url}
        icon={ViewColumnsIcon}
        className={className}
        onClick={() => {
          analytics.track('contentItem.navigate', {
            source: 'workspace-latest-activity',
            type: ContentItemType.BOARD
          });
        }}
        type={ContentItemType.BOARD}
        {...rest}
      >
        <CollectionPreview
          id={publicMode ? publicKey : id}
          children={children}
          publicMode={publicMode}
          publicChildren={boardData?.publicChildren}
          specs={specs}
        />
      </LatestContentListItem>
    );
  }
);
