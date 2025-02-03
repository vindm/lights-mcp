import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Header } from '@tanstack/react-table';
import React, { CSSProperties } from 'react';
import { NOT_MEASURABLE_MODEL_FIELDS } from '#/packages/model-field/constants/modelFields';
import { Skeleton, Tooltip, classNames, useToolTip } from '#/packages/ui';
import { MetricCard } from '#/src/components/metrics/MetricCard';
import { MeasurementSelectionCheckbox } from '#/src/components/visualizations/AdBreakdownTable/MeasurementSelectionCheckbox';
import { TH, THProps } from '#/src/components/visualizations/AdBreakdownTable/th/TH';
import { TableProps } from '#/src/components/visualizations/AdBreakdownTable/types';
import { ColumnMeta } from '#/src/components/visualizations/AdBreakdownTable/utils';
import { ColorScale } from '#/src/components/visualizations/utils';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';

export const SecondTH = React.memo<
  THProps &
    Pick<TableProps, 'selectedColumns' | 'selectedColumnsLimit'> & {
      tableId: string;
      isStatic?: boolean;
      tip?: ColumnMeta['tip'];
      header?: Header<AdBreakdownResult['result'], unknown>;
      isSelectionAllowed: boolean;
      columnColorScale: ColorScale;
      onColumnSelection: (id: string, isSelected: boolean) => void;
    }
>((props) => {
  const {
    tableId,
    tip,
    header,
    isSelectionAllowed,
    columnColorScale,
    onColumnSelection,
    showHeaderPlaceholder,
    selectedColumns,
    selectedColumnsLimit,
    isStatic,
    ...rest
  } = props;

  const id = header?.column.id;
  const { attributes, isDragging, listeners, setNodeRef, transform } = useSortable({
    id: id || ''
  });

  const tipId = id && tip && `${tableId}-th-tooltip-${id}`;
  const tipContent =
    !isSelectionAllowed && id && !selectedColumns.includes(id) ? (
      `Only ${selectedColumnsLimit} metrics can be selected`
    ) : typeof tip === 'string' ? (
      tip
    ) : tip ? (
      <MetricCard {...tip} />
    ) : null;
  const tooltip = useToolTip(tipContent);

  const style: CSSProperties = {
    opacity: isDragging ? 0.8 : 1,
    position: 'relative',
    transform: CSS.Translate.toString(transform), // translate instead of transform to avoid squishing
    transition: 'width transform 0.2s ease-in-out',
    zIndex: isDragging ? 1 : 0
  };

  return (
    <>
      <TH
        {...rest}
        header={header}
        showHeaderPlaceholder={showHeaderPlaceholder}
        className={classNames(rest.className, 'relative hover:bg-neutral-50')}
        ref={setNodeRef}
        style={style}
      >
        <div
          className={'flex grow shrink truncate items-center gap-x-2 h-full'}
          data-tooltip-id={isSelectionAllowed ? tipId : undefined}
        >
          {isStatic || !id || NOT_MEASURABLE_MODEL_FIELDS.includes(id) ? (
            <div
              className={'flex flex-1 h-full items-center truncate'}
              data-tooltip-id={!isSelectionAllowed ? tipId : undefined}
            >
              {showHeaderPlaceholder ? (
                <Skeleton width={'75%'} size={'2xs'} />
              ) : (
                <span className={'truncate'}>{props.children}</span>
              )}
            </div>
          ) : (
            <div className='flex items-center gap-x-1.5 w-full' data-tooltip-id={tooltip?.id}>
              <MeasurementSelectionCheckbox
                selectedColumns={selectedColumns}
                itemId={id}
                isLoading={showHeaderPlaceholder}
                limit={selectedColumnsLimit}
                color={columnColorScale(id)}
                onChange={onColumnSelection}
              />

              <div
                className={'flex flex-1 h-full items-center truncate cursor-grab'}
                {...attributes}
                {...listeners}
              >
                <span className={'truncate'}>{props.children}</span>
              </div>
            </div>
          )}
        </div>
      </TH>
      {tooltip ? (
        <Tooltip place={'top'} positionStrategy={'fixed'} {...tooltip}>
          {tooltip.content}
        </Tooltip>
      ) : null}
    </>
  );
});
