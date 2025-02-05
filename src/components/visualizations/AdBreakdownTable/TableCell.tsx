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
  labelClassName?: string;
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
    labelClassName,
    width = 'auto',
    canExpand,
    getToggleExpandedHandler,
    isExpanded,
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
      style={{ width }}
      {...rest}
    >
      {isFirst ? (
        <div
          className={classNames(
            'flex shrink content-center border-r border-r-dark-100 items-center',
            labelClassName
          )}
        >
          {props.children}
        </div>
      ) : (
        <div
          className={classNames('px-3 py-1 flex shrink h-full items-center', labelClassName)}
          data-tooltip-id={tooltipId}
        >
          {props.children}
          {tooltipId ? (
            <Tooltip id={tooltipId} place={'top'} positionStrategy={'fixed'}>
              {tip}
            </Tooltip>
          ) : null}
        </div>
      )}
    </td>
  );
};
