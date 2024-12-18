import React from 'react';
import { Skeleton, TooltipProps, classNames } from '#/packages/ui';
import { useImmediateItemState } from '#/packages/ui/src/hooks/useImmediateItemState';
import { MetricCard, MetricCardProps } from '#/src/components/metrics/MetricCard';
import { UseSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';
import { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { ColoredCheckbox, ColoredCheckboxProps } from './ColoredCheckbox';

export const MeasurementSelectionCheckbox: React.FC<
  Omit<ColoredCheckboxProps, 'onChange'> & {
    selectedColumns: UseSelectedColumnsState[0];
    isLoading?: boolean;
    itemId: string;
    limit: number;
    tipId?: string;
    tip?: Partial<MetricCardProps>;
    onChange: (id: AdBreakdownSpecsColumn['propertyName'], isSelected: boolean) => void;
  }
> = React.memo((props) => {
  const { selectedColumns, limit, itemId, isLoading, onChange, tip, ...rest } = props;

  const [selected, setSelected] = useImmediateItemState<boolean>(
    selectedColumns.includes(itemId),
    (isSelected: boolean) => onChange(itemId, isSelected)
  );

  const selectionLimit = limit === 1 ? Infinity : limit;
  const isNotAllowed = !selected && selectedColumns.length >= selectionLimit;
  const isDisabled = props.isDisabled || isNotAllowed;

  const measurementColor = selected ? rest.color : 'primary-500';

  return (
    <Skeleton active={isLoading}>
      <ColoredCheckbox
        // @ts-expect-error TODO: fix type issue on MetricCardProps and tip spread
        tip={typeof tip === 'string' ? tip : tip ? <MetricCard {...tip} /> : null}
        tipProps={tipProps}
        {...rest}
        className={classNames(rest.className, 'truncate gap-2')}
        color={selected ? measurementColor || 'gray-500' : 'gray-500'}
        isSelected={selected}
        isDisabled={isDisabled}
        onChange={setSelected}
      />
    </Skeleton>
  );
});

const tipProps: TooltipProps = { positionStrategy: 'fixed', place: 'top' };
