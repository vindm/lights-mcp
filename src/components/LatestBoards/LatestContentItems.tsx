'use client';

import React, { useMemo } from 'react';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { isRootContentItem, isTextContentItem } from '#/packages/content-item/utils/type';
import { Skeleton } from '#/packages/ui';
import { PageSection } from '#/src/components/Page/PageSection';
import { LatestContentItem } from './LatestContentItem';

export const LatestContentItems: React.FC = () => {
  const { contentItems, isContentItemsLoading } = useContentItems({});
  const itemsPerRow = 5;

  const latestContentItems = useMemo<ContentItem[]>(() => {
    return contentItems
      .filter((item) => !isRootContentItem(item) && !isTextContentItem(item))
      .sort((a, b) => (b.updatedAt > a.updatedAt ? 1 : -1))
      .slice(0, 20);
  }, [contentItems]);

  if (isContentItemsLoading) {
    return (
      <PageSection title={'Latest activity'}>
        <div className='grid grid-cols-5 gap-2 md:gap-4'>
          {[...Array(itemsPerRow).keys()].map((i) => (
            <Skeleton active key={i}>
              <div className={`w-full min-h-44`} />
            </Skeleton>
          ))}
        </div>
      </PageSection>
    );
  }

  if (!latestContentItems || latestContentItems.length === 0) {
    return null;
  }

  return latestContentItems.length > 0 ? (
    <PageSection title={'Latest activity'}>
      <div className='-mx-10 max-w-[calc(100vw_+_16px)] [mask-image:linear-gradient(90deg,_#0000_0%,_#000_3%_95%,_#0000_100%)]'>
        <div className='max-w-full no-scrollbar overflow-auto snap-x scroll-px-10 scroll-mx-10 flex gap-2 md:gap-4 -mt-2'>
          {latestContentItems?.map(
            ({
              name,
              id,
              description,
              updatedAt,
              createdAt,
              children,
              specs,
              isFolder,
              type,
              blocked
            }) => (
              <LatestContentItem
                key={id}
                name={name}
                description={description}
                id={id}
                updatedAt={updatedAt}
                createdAt={createdAt}
                children={children}
                isFolder={isFolder}
                type={type}
                specs={specs}
                className={'first:ml-10 last:mr-10'}
                blocked={blocked}
              />
            )
          )}
        </div>
      </div>
    </PageSection>
  ) : null;
};
