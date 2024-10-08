import React from 'react';
import { ContentItem } from '#/packages/content-items/types/ContentItem';
import { isFolderContentItem } from '#/packages/content-items/utils/type';
import { LatestBoard } from '#/src/components/LatestBoards/LatestBoard';
import { LatestReport } from '#/src/components/LatestBoards/LatestReport';

export const LatestContentItem: React.FC<
  Pick<
    ContentItem,
    | 'name'
    | 'id'
    | 'description'
    | 'updatedAt'
    | 'createdAt'
    | 'children'
    | 'type'
    | 'isFolder'
    | 'specs'
  > & { className: string }
> = ({ isFolder, type, children, ...rest }) => {
  return isFolderContentItem({ isFolder, type } as ContentItem) ? (
    <LatestBoard children={children} {...rest} />
  ) : (
    <LatestReport {...rest} />
  );
};
