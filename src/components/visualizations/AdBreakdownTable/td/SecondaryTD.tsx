import React from 'react';
import { FieldGoalDirection, ModelField } from '#/packages/model-field/types/ModelField';
import { getBreakdownsPropertyNames } from '#/packages/model-field/utils/getBreakdownsPropertyNames';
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
    Pick<TableProps, 'breakdowns' | 'showPlaceholder'> & {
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
    breakdowns,
    data,
    value,
    className,
    isExpanded,
    labelClassName,
    ...rest
  } = props;

  const cluster =
    (breakdowns &&
      summary?.top.find((item) =>
        getBreakdownsPropertyNames(breakdowns).every(
          (breakdown) => item[breakdown] === data[breakdown]
        )
      )?.cluster) ??
    -1;

  return (
    <TableCell
      id={id}
      rowId={rowId}
      tableId={tableId}
      isLast={isLast}
      isFirstRow={isFirstRow}
      isLastRow={isLastRow}
      {...rest}
      className={classNames(clusterClassNames[cluster], 'line-clamp-2', className)}
      labelClassName={classNames('px-3 py-1 h-full', labelClassName)}
      tip={
        summary &&
        breakdowns &&
        !showPlaceholder && (
          <TableCellSummaryTip
            key={value}
            value={value}
            avg={summary.avg}
            shouldBeMore={summary.goalDirection === FieldGoalDirection.HIGHER}
          />
        )
      }
    >
      {showPlaceholder || !props.children ? (
        <CellSkeleton isFirstCell={false} includeThumbnail={false} />
      ) : (
        <span className={'truncate text-gray-800'}>{props.children}</span>
      )}
    </TableCell>
  );
});
