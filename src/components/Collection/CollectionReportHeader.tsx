'use client';
import Link from 'next/link';
import React, { useContext, useState } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { ContentItemShareButton } from '#/packages/content-item/components/ContentItemShareButton';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { classNames } from '#/packages/ui';
import { DragButton } from '#/packages/ui/src/components/Button/DragButton';
import { BoardContext } from '#/src/components/Collection/Board/BoardContext/BoardContext';
import { CollectionReportDropdown } from '#/src/components/Collection/CollectionReportDropdown';
import { ReportDescription } from '#/src/components/Report/ReportDescription';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';

export const collectionReportHeaderSize = 61;

export const CollectionReportHeader: React.FC<{
  model: AdBreakdownModel;
  data?: ContentItem;
  allowsDragging: boolean;
}> = ({ model, data, allowsDragging = true }) => {
  const analytics = useAnalytics();
  const [dropOpened, setDropOpened] = useState(false);

  const { boardId, publicMode, disabled, forceShowPublicStatus } = useContext(BoardContext);

  return (
    <div
      className={
        'relative group/header flex items-center justify-between gap-4 bg-gray-50 border-b border-gray-100 hover:bg-gray-100 py-2.5 pl-4 pr-2 transition-all rounded-t'
      }
      style={{ height: `${collectionReportHeaderSize}px` }}
    >
      <div
        className={
          'flex flex-col justify-center gap-y-1 rounded-t min-h-7 max-w-full overflow-hidden'
        }
      >
        <Link
          onClick={() => {
            analytics.track('contentItem.visitFromBoard', data);
          }}
          href={publicMode ? `/${data?.publicKey}?pid=${boardId}` : `/report/${data?.id}`}
        >
          <h3 className={'text-sm font-semibold truncate'}>{data?.name || 'Untitled'}</h3>
          <span className={'absolute inset-0'} />
        </Link>
        <ReportDescription model={model} report={data} className={'flex items-center gap-1.5'} />
      </div>
      <div className={classNames('flex items-center gap-0.5 min-h-7 relative z-10')}>
        {disabled ? null : (
          <CollectionReportDropdown
            data={data}
            open={dropOpened}
            onOpenChange={setDropOpened}
            className={classNames(
              'text-black',
              dropOpened
                ? 'opacity-100'
                : 'opacity-0 group-hover/report:opacity-75 hover:!opacity-100'
            )}
          />
        )}

        {data && !disabled ? (
          <ContentItemShareButton
            size={'xs'}
            id={data.id}
            weight={'ghost'}
            color={'neutral'}
            label={''}
            buttonProps={{
              noBorder: true,
              className: forceShowPublicStatus
                ? 'opacity-75 hover:opacity-100'
                : 'opacity-0 group-hover/report:opacity-75 hover:!opacity-100'
            }}
          />
        ) : null}

        {allowsDragging && !disabled ? (
          <div className={'opacity-0 absolute pointer-events-none'}>
            <DragButton size={'xs'} slot='drag' onClick={(e) => e.stopPropagation()} />
          </div>
        ) : null}
      </div>
    </div>
  );
};
