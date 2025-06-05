import React, { useCallback } from 'react';
import { AdBreakdownSpecsColumn } from '#/packages/model/types/AdBreakdownModel';
import { Skeleton, TooltipProps, classNames } from '#/packages/ui';
import { useImmediateItemState } from '#/packages/ui/src/hooks/useImmediateItemState';
import { MetricCard, MetricCardProps } from '#/src/components/metrics/MetricCard';
import { ColoredCheckbox, ColoredCheckboxProps } from './ColoredCheckbox';

export const MeasurementSelectionCheckbox: React.FC<
  Omit<ColoredCheckboxProps, 'onChange'> & {
    isOverLimit: boolean;
    selected: boolean;
    isLoading?: boolean;
    itemId: string;
    tipId?: string;
    tip?: Partial<MetricCardProps>;
    onChange: (id: AdBreakdownSpecsColumn['propertyName'], isSelected: boolean) => void;
  }
> = React.memo((props) => {
  const {
    itemId,
    selected: initialSelected,
    isOverLimit,
    isLoading,
    onChange,
    tip,
    ...rest
  } = props;

  const [selected, setSelected] = useImmediateItemState<boolean>(
    initialSelected,
    useCallback((isSelected: boolean) => onChange(itemId, isSelected), [onChange, itemId])
  );

  const isNotAllowed = !selected && isOverLimit;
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
        color={selected && initialSelected ? measurementColor || 'gray-500' : 'gray-300'}
        isSelected={selected}
        isDisabled={isDisabled}
        onChange={setSelected}
      />
    </Skeleton>
  );
});

const tipProps: TooltipProps = { positionStrategy: 'fixed', place: 'top' };
