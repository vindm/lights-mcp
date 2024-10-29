'use client';
import React from 'react';
import { useAnalytics } from '#/packages/analytics';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { isFolderContentItem } from '#/packages/content-item/utils/type';
import { LatestBoard } from '#/src/components/LatestBoards/LatestBoard';
import { PageSection } from '#/src/components/Page/PageSection';

export const CollectionFolders: React.FC<{
  items: ContentItem['id'][];
  getItemData: (id: ContentItem['id']) => ContentItem;
  publicMode?: boolean;
  boardId?: string;
}> = (props) => {
  const { items, getItemData, publicMode, boardId } = props;
  const folders = items.map(getItemData).filter((item) => item && isFolderContentItem(item));

  return folders?.length ? (
    <PageSection title={'Boards'}>
      <div className='-mx-10 [mask-image:linear-gradient(90deg,_#0000_0%,_#000_5%_95%,_#0000_100%)]'>
        <div className='max-w-full no-scrollbar overflow-auto snap-x scroll-px-10 scroll-mx-10 flex gap-6 -mt-2'>
          {folders.map((folder) => (
            <CollectionFolder
              key={folder.id}
              data={folder}
              parentId={boardId}
              publicMode={publicMode}
            />
          ))}
        </div>
      </div>
    </PageSection>
  ) : null;
};

export const CollectionFolder: React.FC<{
  data?: ContentItem;
  publicUrl?: string;
}> = ({ data: folder, publicMode, parentId }) => {
  const analytics = useAnalytics();

  if (!folder) {
    return;
  }

  return (
    <LatestBoard
      onClick={() => {
        analytics.track('contentItem.visitFromBoard', folder);
      }}
      {...folder}
      publicMode={publicMode}
      parentId={parentId}
      className={'[&>div]:border-0 first:ml-10 last:mr-10'}
    />
  );
};
