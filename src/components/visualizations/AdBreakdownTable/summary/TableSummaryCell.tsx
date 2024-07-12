import React from 'react';
import { classNames } from '#/packages/ui';
import type { FieldSummary } from '#/src/components/visualizations/AdBreakdownTable/summary/useSummaryQuery';
import {
  TableCell,
  TableCellProps
} from '#/src/components/visualizations/AdBreakdownTable/TableCell';
import type { ColumnMeta } from '#/src/components/visualizations/AdBreakdownTable/utils';
import { formatValueFull } from '#/src/utils/format/formatValueFull';

export const TableSummaryCell: React.FC<
  TableCellProps & {
    field?: ColumnMeta['field'];
    summary?: FieldSummary;
    currency?: string;
  }
> = React.memo((props) => {
  const { summary, currency, ...rest } = props;
  const { field, isFirst } = props;

  return (
    <TableCell isLastRow interactive={false} {...rest}>
      <div className={classNames('flex h-12 items-center truncate', isFirst ? 'my-2 px-4' : '')}>
        {isFirst ? (
          <span className={'font-semibold truncate'}>Net results</span>
        ) : summary && field ? (
          <div className={'flex flex-col gap-1 truncate'}>
            <span className={'text-xs text-gray-900 truncate'}>
              {summary.sum ? formatValueFull(summary.sum, field.renderFormat, currency) : '-'}
            </span>
            {summary.avg ? (
              <span className={'text-gray-500 text-xs truncate'}>
                Avg. {formatValueFull(summary.avg, field.renderFormat, currency)}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
    </TableCell>
  );
});
