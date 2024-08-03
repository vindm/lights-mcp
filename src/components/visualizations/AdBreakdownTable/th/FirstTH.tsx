import React from 'react';
import { classNames } from '#/packages/ui';
import { AllItemsSelectionCheckbox } from '#/src/components/visualizations/AdBreakdownTable/ItemSelectionCheckbox';
import { TH, THProps } from '#/src/components/visualizations/AdBreakdownTable/th/TH';
import { ColumnMeta } from '#/src/components/visualizations/AdBreakdownTable/utils';

export const FirstTH = React.memo<
  THProps & {
    field?: ColumnMeta['field'];
    dataLength: number;
    selectedRowsCount: number;
    onAllRowsSelection: (isSelected: boolean) => void;
  }
>((props) => {
  const {
    field,
    dataLength,
    selectedRowsCount,
    onAllRowsSelection,
    isLoading,
    showHeaderPlaceholder,
    ...rest
  } = props;

  return (
    <TH
      {...rest}
      isLoading={isLoading}
      showHeaderPlaceholder={showHeaderPlaceholder}
      className={classNames(
        rest.className,
        'sm:sticky left-0 z-20 [&>div]:border-l [&>div]:rounded-bl'
      )}
    >
      <AllItemsSelectionCheckbox
        isLoading={isLoading || showHeaderPlaceholder}
        field={field}
        itemsCount={Math.min(dataLength, selectedRowsCount || 0)}
        onChange={onAllRowsSelection}
      />
    </TH>
  );
});
