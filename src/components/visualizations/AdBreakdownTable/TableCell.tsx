import { Cell } from '@tanstack/react-table';
import React from 'react';
import { Tooltip, classNames } from '#/packages/ui';
import { getCellSize } from './utils';

export interface TableCellProps extends React.ComponentProps<'td'> {
  tableId?: string;
  cells: Cell<any, unknown>[];
  cell: Cell<any, unknown>;
  cellIndex: number;
  isLastRow?: boolean;
  width: number;
  tip?: any;
  interactive?: boolean;
}

export const TableCell: React.FC<TableCellProps> = (props) => {
  const {
    tableId,
    cells,
    cell,
    cellIndex,
    isLastRow,
    width,
    tip,
    className,
    interactive = true,
    ...rest
  } = props;

  const isFirstCell = cellIndex === 0;
  const isLastCell = cellIndex === cells.length - 1;

  const tooltipId = tip ? `${tableId}-cell-tooltip-${cell.id}` : undefined;

  return (
    <td
      style={{ width: getCellSize(cellIndex, cells, width) }}
      className={classNames(
        'truncate p-0 text-sm text-gray-900',
        isFirstCell
          ? 'sticky left-0 z-10 bg-white border-l border-l-transparent'
          : 'border-r border-r-transparent',
        interactive && isFirstCell ? 'hover:bg-gray-100 hover:border-l-neutral-2' : '',
        isLastRow ? (isFirstCell ? 'rounded-bl' : isLastCell ? 'rounded-br' : '') : '',
        className
      )}
      {...rest}
    >
      {isFirstCell ? (
        <div className='flex shrink content-center border-r border-r-neutral-2 items-center'>
          {props.children}
        </div>
      ) : tooltipId ? (
        <div className={'px-3 py-1 flex shrink h-full items-center'}>
          <span className={'w-fit'} data-tooltip-id={tooltipId}>
            {props.children}
          </span>
          <Tooltip key={cell.id} id={tooltipId} place={'top'} positionStrategy={'fixed'}>
            {tip}
          </Tooltip>
        </div>
      ) : (
        <div className={'px-3 py-1 flex shrink h-full items-center'}>{props.children}</div>
      )}
    </td>
  );
};
