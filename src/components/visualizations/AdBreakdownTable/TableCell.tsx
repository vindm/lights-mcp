import { Cell } from '@tanstack/react-table';
import React from 'react';
import { Tooltip, classNames } from '#/packages/ui';
import { getCellSize } from './utils';

export interface TableCellProps extends React.ComponentProps<'td'> {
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
      ) : tip ? (
        <div className={'px-3 py-1 flex shrink h-full items-center'}>
          <span className={'w-fit'} data-tooltip-id={tip ? `cell-tooltip-${cell.id}` : undefined}>
            {props.children}
          </span>
        </div>
      ) : (
        <div className={'px-3 py-1 flex shrink h-full items-center'}>{props.children}</div>
      )}
      <Tooltip
        key={cell.id}
        id={`cell-tooltip-${cell.id}`}
        place={'top'}
        positionStrategy={'fixed'}
      >
        {tip}
      </Tooltip>
    </td>
  );
};
