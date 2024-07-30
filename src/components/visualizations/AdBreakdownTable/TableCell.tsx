import React from 'react';
import { Tooltip, classNames } from '#/packages/ui';

export interface TableCellProps extends React.ComponentProps<'td'> {
  rowId?: string;
  tableId?: string;
  isFirst?: boolean;
  isLast?: boolean;
  isFirstRow?: boolean;
  isLastRow?: boolean;
  tip?: any;
  interactive?: boolean;
}

export const TableCell: React.FC<TableCellProps> = (props) => {
  const {
    id,
    rowId,
    tableId,
    isFirst,
    isFirstRow,
    isLast,
    isLastRow,
    tip,
    className,
    interactive = true,
    ...rest
  } = props;

  const tooltipId = tip ? `${tableId}-${rowId}-cell-tooltip-${id}` : undefined;

  return (
    <td
      className={classNames(
        'truncate p-0 text-sm text-gray-900',
        isFirst ? 'border-l border-l-transparent' : 'border-r border-r-transparent',
        isLastRow ? (isFirst ? 'rounded-bl' : isLast ? 'rounded-br' : '') : '',
        className
      )}
      {...rest}
    >
      {isFirst ? (
        <div className='flex shrink content-center border-r border-r-neutral-2 items-center'>
          {props.children}
        </div>
      ) : tooltipId ? (
        <div className={'px-3 py-1 flex shrink h-full items-center'} data-tooltip-id={tooltipId}>
          <span className={'w-fit'}>{props.children}</span>
          <Tooltip id={tooltipId} place={'top'} positionStrategy={'fixed'}>
            {tip}
          </Tooltip>
        </div>
      ) : (
        <div className={'px-3 py-1 flex shrink h-full items-center'}>{props.children}</div>
      )}
    </td>
  );
};
