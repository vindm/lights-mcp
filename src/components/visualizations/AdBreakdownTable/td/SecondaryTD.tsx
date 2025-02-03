import React from 'react';
import { FieldGoalDirection, ModelField } from '#/packages/model-field/types/ModelField';
import { classNames } from '#/packages/ui';
import { CellSkeleton } from '#/src/components/visualizations/AdBreakdownTable/CellSkeleton';
import { TableSummary } from '#/src/components/visualizations/AdBreakdownTable/summary/calcSummary';
import { clusterClassNames } from '#/src/components/visualizations/AdBreakdownTable/summary/clusterClassNames';
import { TableCellSummaryTip } from '#/src/components/visualizations/AdBreakdownTable/summary/TableCellSummaryTip';
import {
  TableCell,
  TableCellProps
} from '#/src/components/visualizations/AdBreakdownTable/TableCell';
import { TableProps } from '#/src/components/visualizations/AdBreakdownTable/types';

export const SecondaryTD: React.FC<
  TableCellProps &
    Pick<TableProps, 'breakdown' | 'showPlaceholder'> & {
      data: any;
      value: any;
      summary?: TableSummary[ModelField['propertyName']];
    }
> = React.memo((props) => {
  const {
    id,
    rowId,
    tableId,
    showPlaceholder,
    isLast,
    isFirstRow,
    isLastRow,
    summary,
    breakdown,
    data,
    value,
    className,
    ...rest
  } = props;

  const cluster =
    (breakdown && summary?.top.find((item) => item[breakdown] === data[breakdown])?.cluster) ?? -1;

  return (
    <TableCell
      id={id}
      rowId={rowId}
      tableId={tableId}
      isLast={isLast}
      isFirstRow={isFirstRow}
      isLastRow={isLastRow}
      className={classNames(clusterClassNames[cluster], className)}
      {...rest}
      tip={
        summary &&
        breakdown &&
        !showPlaceholder && (
          <TableCellSummaryTip
            key={value}
            value={value}
            breakdown={breakdown}
            avg={summary.avg}
            compare={summary}
            shouldBeMore={summary.goalDirection === FieldGoalDirection.HIGHER}
          />
        )
      }
    >
      {showPlaceholder ? (
        <CellSkeleton isFirstCell={false} includeThumbnail={false} />
      ) : (
        <span className={'truncate text-gray-800'}>{props.children}</span>
      )}
    </TableCell>
  );
});
