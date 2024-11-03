import { Header } from '@tanstack/react-table';
import React, { useContext } from 'react';
import { NOT_MEASURABLE_MODEL_FIELDS } from '#/packages/model-field/constants/modelFields';
import { Skeleton, classNames } from '#/packages/ui';
import { AdBreakdownTableContext } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTableContext';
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
    ...rest
  } = props;

  const id = header?.id;
  const tipId = id && tip && `${tableId}-th-tooltip-${id}`;

  return (
    <TH
      {...rest}
      header={header}
      showHeaderPlaceholder={showHeaderPlaceholder}
      className={classNames(rest.className, 'relative')}
    >
      <div
        className={'flex grow shrink truncate items-center gap-x-2 h-full'}
        data-tooltip-id={isSelectionAllowed ? tipId : undefined}
      >
        {!id || NOT_MEASURABLE_MODEL_FIELDS.includes(id) ? (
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
          <MeasurementSelectionCheckbox
            tipId={!showHeaderPlaceholder ? tipId : undefined}
            tip={
              !isSelectionAllowed && !selectedColumns.includes(id)
                ? `Only ${selectedColumnsLimit} metrics can be selected`
                : tip
            }
            selectedColumns={selectedColumns}
            itemId={id}
            isLoading={showHeaderPlaceholder}
            limit={selectedColumnsLimit}
            color={columnColorScale(id)}
            onChange={onColumnSelection}
          >
            <div className={'flex flex-1 h-full items-center truncate'}>
              <span className={'truncate'}>{props.children}</span>
            </div>
          </MeasurementSelectionCheckbox>
        )}
      </div>
    </TH>
  );
});
