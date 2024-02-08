import React from 'react';
import {
  TableCell,
  TableCellProps
} from '#/src/components/visualizations/AdBreakdownTable/TableCell';
import { classNames } from '#/packages/ui';
import { getFullMetricValueLabel } from '#/src/components/metrics/utils';

export const TableSummaryCell: React.FC<
  TableCellProps & {
    summary?: any;
  }
> = (props) => {
  const { summary, ...rest } = props;
  const { cell, cellIndex } = props;

  const fieldSummary = summary[cell.column.id];

  return (
    <TableCell isLastRow interactive={false} {...rest}>
      <div className={classNames('flex h-12 items-center', cellIndex === 0 ? 'my-2 px-4' : '')}>
        {cellIndex === 0 ? (
          <span className={'font-semibold'}>Net results</span>
        ) : fieldSummary ? (
          <div className={'flex flex-col gap-1'}>
            <span className={'text-xs text-gray-900'}>
              {fieldSummary?.aggregationType === 'SUM'
                ? getFullMetricValueLabel(fieldSummary.sum, fieldSummary.renderFormat)
                : '-'}
            </span>
            <span className={'text-gray-500 text-xs'}>
              Avg {getFullMetricValueLabel(fieldSummary.avg, fieldSummary.renderFormat)}
            </span>
          </div>
        ) : null}
      </div>
    </TableCell>
  );
};
