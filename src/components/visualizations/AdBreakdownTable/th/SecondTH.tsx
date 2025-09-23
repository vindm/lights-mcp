import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Header } from '@tanstack/react-table';
import React, { CSSProperties, memo, useContext, useMemo } from 'react';
import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { ReportContext } from '#/packages/content-item/components/ReportContextProvider';
import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import { isMeasurableField } from '#/packages/model-field/constants/modelFields';
import { Skeleton, Tooltip, classNames, useToolTip } from '#/packages/ui';
import { MetricCard } from '#/src/components/metrics/MetricCard';
import { MeasurementSelectionCheckbox } from '#/src/components/visualizations/AdBreakdownTable/MeasurementSelectionCheckbox';
import { TH, THProps } from '#/src/components/visualizations/AdBreakdownTable/th/TH';
import { ColumnMeta } from '#/src/components/visualizations/AdBreakdownTable/utils';

export const SecondTH = memo<
  THProps & {
    tableId: string;
    isStatic?: boolean;
    tip?: ColumnMeta['tip'];
    header?: Header<AdBreakdownResult['result'], unknown>;
    color: string;
    isOverLimit: boolean;
    isSelectionAllowed: boolean;
    selected: boolean;
    onSelected: (id: string, isSelected: boolean) => void;
  }
>((props) => {
  const {
    tableId,
    tip,
    header,
    selected,
    isSelectionAllowed,
    isOverLimit,
    color,
    onSelected,
    showHeaderPlaceholder,
    isStatic,
    ...rest
  } = props;

  const { type } = useContext(ReportContext);

  const id = header?.column.id;
  const { attributes, isDragging, listeners, setNodeRef, transform } = useSortable({
    id: id || ''
  });

  const tipId = id && tip && `${tableId}-th-tooltip-${id}`;
  const tipContent = typeof tip === 'string' ? tip : tip ? <MetricCard {...tip} /> : null;
  const tooltip = useToolTip(tipContent);

  const style: CSSProperties = useMemo(
    () => ({
      opacity: isDragging ? 0.8 : 1,
      position: 'relative',
      transform: CSS.Translate.toString(transform), // translate instead of transform to avoid squishing
      transition: 'width transform 0.2s ease-in-out',
      zIndex: isDragging ? 1 : 0
    }),
    [isDragging, transform]
  );

  return (
    <>
      <TH
        {...rest}
        header={header}
        showHeaderPlaceholder={showHeaderPlaceholder}
        className={classNames(rest.className, 'hover:bg-neutral-50')}
        ref={setNodeRef}
        style={style}
      >
        <div
          className={'flex grow shrink truncate items-center gap-x-2 h-full'}
          data-tooltip-id={isSelectionAllowed ? tipId : undefined}
        >
          {isStatic || !id || !isMeasurableField(id) ? (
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
              {rest.disableUI || type === ContentItemType.CATEGORIZATION_REPORT ? null : (
                <MeasurementSelectionCheckbox
                  itemId={id}
                  isOverLimit={isOverLimit}
                  selected={selected}
                  isLoading={showHeaderPlaceholder}
                  color={color}
                  onChange={onSelected}
                />
              )}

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
