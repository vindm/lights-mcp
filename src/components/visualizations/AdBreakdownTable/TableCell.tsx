import React, { memo } from 'react';
import { Tooltip, classNames } from '#/packages/ui';

export interface TableCellProps extends React.ComponentProps<'td'> {
  rowId?: string;
  tableId?: string;
  parentId?: string;
  isFirst?: boolean;
  isLast?: boolean;
  isFirstRow?: boolean;
  isLastRow?: boolean;
  tip?: any;
  labelClassName?: string;
}

export const TableCell: React.FC<TableCellProps> = memo((props) => {
  const {
    id,
    rowId,
    tableId,
    parentId,
    isFirst,
    isFirstRow,
    isLast,
    isLastRow,
    tip,
    className,
    labelClassName,
    width = 'auto',
    style,
    ...rest
  } = props;

  const tooltipId = tip ? `${tableId}-${rowId}-cell-tooltip-${id}` : undefined;

  return (
    <td
      className={classNames(
        'px-0 py-0 text-sm text-gray-900',
        isFirst ? 'border-l border-l-transparent' : 'border-r border-r-transparent',
        isLastRow ? (isFirst ? 'rounded-bl' : isLast ? 'rounded-br' : '') : '',
        className
      )}
      style={{ width, ...style }}
      {...rest}
    >
      <div
        className={classNames('flex shrink content-center items-center max-w-full', labelClassName)}
        data-tooltip-id={tooltipId}
      >
        {props.children}
        {tooltipId ? (
          <Tooltip id={tooltipId} place={'top'} positionStrategy={'fixed'}>
            {tip}
          </Tooltip>
        ) : null}
      </div>
    </td>
  );
});
