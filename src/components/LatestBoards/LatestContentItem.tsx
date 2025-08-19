import React, { memo } from 'react';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { isFolderContentItem } from '#/packages/content-item/utils/type';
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
> = memo(({ isFolder, type, children, ...rest }) => {
  return isFolderContentItem({ isFolder, type } as ContentItem) ? (
    <LatestBoard children={children} {...rest} />
  ) : (
    <LatestReport {...rest} type={type} />
  );
});
