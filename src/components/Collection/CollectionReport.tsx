import React, { useContext } from 'react';
import { Key } from 'react-aria-components';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { BoardContext } from '#/src/components/Collection/Board/BoardContext/BoardContext';
import { CollectionReportBody } from '#/src/components/Collection/CollectionReportBody';
import {
  CollectionReportHeader,
  collectionReportHeaderSize
} from '#/src/components/Collection/CollectionReportHeader';
import { useReportModel } from '#/src/components/Report/Report';

export const CollectionReport: React.FC<{
  id: Key;
  width?: number;
  height?: number;
  data?: ContentItem;
  publicMode?: boolean;
  allowsDragging?: boolean;
  resizingRowKey?: Key | null;
  resizingCellKey: Key | null;
}> = React.memo((props) => {
  const {
    id,
    data: report,
    width,
    height,
    allowsDragging = true,
    resizingCellKey,
    resizingRowKey
  } = props;

  const { publicMode } = useContext(BoardContext);

  const model = useReportModel({
    id: (publicMode && report?.publicKey) || report?.id || id,
    report
  });

  return (
    <div
      key={id}
      data-report-id={id}
      className={
        'group/report w-full flex flex-col rounded relative z-10 hover:z-[60] max-h-full bg-white justify-start'
      }
    >
      <CollectionReportHeader data={report} model={model} allowsDragging={allowsDragging} />
      <CollectionReportBody
        offset={collectionReportHeaderSize + 2}
        id={id}
        model={model}
        width={width}
        height={height}
        publicMode={publicMode}
        blocked={report?.blocked}
        isStatic={report?.blocked || Boolean(resizingCellKey || resizingRowKey)}
      />
    </div>
  );
});
