import React from 'react';
import { classNames } from '#/packages/ui';
import { getFullMetricValueLabel } from '#/src/components/metrics/utils';
import {
  TableCell,
  TableCellProps
} from '#/src/components/visualizations/AdBreakdownTable/TableCell';
import { ModelField } from '#/src/types/ModelField';

export const TableSummaryCell: React.FC<
  TableCellProps & {
    summary?: any;
  }
> = (props) => {
  const { summary, ...rest } = props;
  const { cell, cellIndex } = props;

  const field = cell.column.columnDef.meta?.field as ModelField;

  return (
    <TableCell isLastRow interactive={false} {...rest}>
      <div
        className={classNames(
          'flex h-12 items-center truncate',
          cellIndex === 0 ? 'my-2 px-4' : ''
        )}
      >
        {cellIndex === 0 ? (
          <span className={'font-semibold'}>Net results</span>
        ) : summary && field ? (
          <div className={'flex flex-col gap-1 truncate'}>
            <span className={'text-xs text-gray-900 truncate'}>
              {field?.aggregationType === 'SUM'
                ? getFullMetricValueLabel(summary.sum, field.renderFormat)
                : '-'}
            </span>
            <span className={'text-gray-500 text-xs truncate'}>
              Avg. {getFullMetricValueLabel(summary.avg, field.renderFormat)}
            </span>
          </div>
        ) : null}
      </div>
    </TableCell>
  );
};
