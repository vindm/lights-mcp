import React from 'react';
import { useEnhancedModelFields } from '#/packages/ai-copilot/components/research/artifacts/useEnhancedModelFields';
import { useNormalizedDataAndColumns } from '#/packages/ai-copilot/components/research/artifacts/useNormalizedColumns';
import { useSortedData } from '#/packages/ai-copilot/components/research/artifacts/useSortedData';
import { formatValue } from '#/packages/ai-copilot/components/research/artifacts/utils';
import { FieldGoalDirection } from '#/packages/model-field';
import { classNames } from '#/packages/ui';
import { ChangeLabel } from '#/src/components/metrics/ChangeLabel';
import { TableCell } from '#/src/components/visualizations/AdBreakdownTable/TableCell';
import { TH } from '#/src/components/visualizations/AdBreakdownTable/th/TH';

export const ArtifactTable = ({
  data: initialData,
  columns: initialColumns,
  expanded = false,
  maxRows = 100
}) => {
  const { data, columns } = useNormalizedDataAndColumns({
    columns: initialColumns,
    data: initialData
  });
  const enhancedModelFields = useEnhancedModelFields({ columns });
  const { data: sortedData, sortConfig, handleSort } = useSortedData({ data });

  const displayData = sortedData.slice(0, maxRows);

  return (
    <table className='min-w-full w-fit text-sm rounded border-collapse '>
      <thead>
        <tr className=''>
          {columns.map((column, i) => (
            <TH
              key={column.key}
              isLast={i === columns.length - 1}
              canSort
              isSorted={sortConfig.key === column.key}
              className={classNames(
                'border-neutral-100',
                i === 0 ? 'border-l' : '',
                expanded ? 'border-t' : ''
              )}
              onClick={() => handleSort(column.key)}
            >
              {column.label}
            </TH>
          ))}
        </tr>
      </thead>
      <tbody>
        {displayData.map((row, index) => (
          <tr key={index} data-testid={'table-row'}>
            {columns.map((column, j) => (
              <TableCell
                className={classNames(
                  'px-3 py-2  bg-white border-neutral-100',
                  j === 0 ? 'border-l' : '',
                  'border-r border-b'
                )}
                key={column.key}
                id={column.key + '-' + index}
                rowId={index}
                isFirst={j === 0}
                isFirstRow={index === 0}
                isLast={j === columns.length - 1}
                isLastRow={index === displayData.length - 1}
              >
                {typeof row[`${column.key}_prev`] !== 'undefined' ? (
                  <div className={'flex items-center w-full justify-between'}>
                    <span className={'whitespace-nowrap'}>
                      {formatValue(row[`${column.key}_prev`], enhancedModelFields?.get(column.key))}
                      {' -> '}
                      {formatValue(row[column.key], enhancedModelFields?.get(column.key))}
                    </span>
                    <ChangeLabel
                      diff={
                        row[column.key] == row[`${column.key}_prev`]
                          ? 0
                          : row[`${column.key}_prev`]
                            ? (row[column.key] - row[`${column.key}_prev`]) /
                              row[`${column.key}_prev`]
                            : 1
                      }
                      indicator={'icon'}
                      previousPeriodValue={row[`${column.key}_prev`]}
                      className={'metricsList__item-value ml-2 text-right justify-end'}
                      shouldBePositive={
                        enhancedModelFields.get(column.key)?.goalDirection ===
                        FieldGoalDirection.HIGHER
                      }
                    />
                  </div>
                ) : (
                  formatValue(row[column.key], enhancedModelFields?.get(column.key))
                )}
              </TableCell>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};
