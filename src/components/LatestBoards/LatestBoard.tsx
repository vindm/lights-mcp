import { ViewColumnsIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { ContentItem } from '#/packages/content-items/types/ContentItem';
import { CollectionDescription } from '#/src/components/Collection/CollectionDescription';
import { CollectionPreview } from '#/src/components/Collection/CollectionPreview';
import { LatestContentListItem } from '#/src/components/LatestBoards/LatestContentListItem';

export const LatestBoard: React.FC<
  Pick<
    ContentItem,
    'id' | 'name' | 'description' | 'children' | 'specs' | 'updatedAt' | 'createdAt'
  > & { className?: string; onClick?: () => void }
> = ({ id, name, description, specs, updatedAt, createdAt, children, className, ...rest }) => {
  return (
    <LatestContentListItem
      key={id}
      id={id}
      name={name}
      description={<CollectionDescription description={description} children={children} />}
      updatedAt={updatedAt}
      createdAt={createdAt}
      to={`/board/${id}`}
      icon={ViewColumnsIcon}
      className={className}
      {...rest}
    >
      <CollectionPreview children={children} specs={specs} />
    </LatestContentListItem>
  );
};
