import React from 'react';
import { Tooltip, classNames } from '#/packages/ui';

export interface TableCellProps extends React.ComponentProps<'td'> {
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

  const tooltipId = tip ? `${tableId}-cell-tooltip-${id}` : undefined;

  return (
    <td
      className={classNames(
        'truncate p-0 text-sm text-gray-900',
        isFirst
          ? 'sticky left-0 z-10 bg-white border-l border-l-transparent'
          : 'border-r border-r-transparent',
        interactive && isFirst ? 'hover:bg-gray-100 hover:border-l-neutral-2' : '',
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
        <div className={'px-3 py-1 flex shrink h-full items-center'}>
          <span className={'w-fit'} data-tooltip-id={tooltipId}>
            {props.children}
          </span>
          <Tooltip key={id} id={tooltipId} place={'top'} positionStrategy={'fixed'}>
            {tip}
          </Tooltip>
        </div>
      ) : (
        <div className={'px-3 py-1 flex shrink h-full items-center'}>{props.children}</div>
      )}
    </td>
  );
};
