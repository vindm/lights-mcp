import { ViewColumnsIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { useAnalytics } from '#/packages/analytics';
import { UNTITLED_BOARD } from '#/packages/content-item';
import { ContentItem, ContentItemType } from '#/packages/content-item/types/ContentItem';
import { CollectionDescription } from '#/src/components/Collection/CollectionDescription';
import { CollectionPreview } from '#/src/components/Collection/CollectionPreview';
import { LatestContentListItem } from '#/src/components/LatestBoards/LatestContentListItem';

export const LatestBoard: React.FC<
  Pick<
    ContentItem,
    'id' | 'name' | 'description' | 'children' | 'specs' | 'updatedAt' | 'createdAt'
  > & { className?: string; onClick?: () => void }
> = ({ id, name, description, specs, updatedAt, createdAt, children, className, ...rest }) => {
  const analytics = useAnalytics();

  return (
    <LatestContentListItem
      key={id}
      id={id}
      name={name || UNTITLED_BOARD}
      description={<CollectionDescription description={description} children={children} />}
      updatedAt={updatedAt}
      createdAt={createdAt}
      to={`/board/${id}`}
      icon={ViewColumnsIcon}
      className={className}
      onClick={() => {
        analytics.track('contentItem.navigate', {
          source: 'workspace-latest-activity',
          type: ContentItemType.BOARD
        });
      }}
      {...rest}
    >
      <CollectionPreview children={children} specs={specs} />
    </LatestContentListItem>
  );
};
