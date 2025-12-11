import React from 'react';
import { ModelField } from '#/packages/model-field/types/ModelField';
import { formatValueFull } from '#/packages/model-field/utils/format/formatValueFull';
import { classNames } from '#/packages/ui';
import type { FieldSummary } from '#/src/components/visualizations/AdBreakdownTable/summary/useSummaryQuery';
import {
  TableCell,
  TableCellProps
} from '#/src/components/visualizations/AdBreakdownTable/TableCell';

export const TableSummaryCell: React.FC<
  TableCellProps & {
    renderFormat?: ModelField['renderFormat'];
    summary?: FieldSummary;
    currency?: string;
  }
> = React.memo((props) => {
  const { renderFormat, summary, currency, ...rest } = props;
  const { isFirst } = props;

  return (
    <TableCell
      isLastRow
      {...rest}
      className={classNames(isFirst ? 'sticky left-0 bg-white' : '')}
      labelClassName={classNames('h-full', rest.labelClassName)}
    >
      <div className={classNames('flex h-12 items-center truncate', 'my-2 px-3')}>
        {isFirst ? (
          <span className={'font-medium truncate'}>Net results</span>
        ) : summary && renderFormat ? (
          <div className={'flex flex-col gap-1 truncate'}>
            <span className={'text-xs text-gray-900 truncate'}>
              {summary.sum
                ? formatValueFull(summary.sum, { format: renderFormat, currency, rawValue: true })
                : '-'}
            </span>
            {summary.avg && renderFormat ? (
              <span className={'text-gray-500 text-xs truncate'}>
                Avg.{' '}
                {formatValueFull(summary.avg, { format: renderFormat, currency, rawValue: true })}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
    </TableCell>
  );
});
