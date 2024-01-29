import React, { useCallback, useMemo, useState } from 'react';
import {
  MenuKey,
  Dropdown,
  DropdownProps,
  DropdownMenu,
  DropdownMenuSearchField,
  SelectOption,
  SelectProps,
  SelectLabel,
  matchMenuItem,
  useSelectItems
} from '#/packages/ui';
import { BREAKDOWN_FIELDS, METRICS_ID } from '../constants';
import { breakdownLabels } from '#/src/constants/breakdown';
import { Breakdown } from '#/src/types/Breakdown';
import { AdBreakdownModelValue } from '#/src/types/AdBreakdownModel';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import { getMeasurementOptions } from '#/src/components/metrics/utils';

const fieldItems: SelectOption[] = BREAKDOWN_FIELDS.reduce(
  (acc, breakdown) => [
    ...acc,
    {
      label: breakdownLabels[breakdown],
      value: breakdown
    }
  ],
  [] as { label: string; value: Breakdown }[]
);

const extraFieldItems: SelectOption[] = [
  {
    label: 'Performance metrics',
    value: METRICS_ID
  }
];

export const PropertyControl: React.FC<
  Pick<SelectProps, 'label' | 'value' | 'onChange'> &
    Omit<DropdownProps, 'children'> & {
      modelValue: AdBreakdownModelValue;
    }
> = (props) => {
  const { modelValue, label, value, onChange, ...rest } = props;

  const { data: modelFields } = useModelFieldsQuery(modelValue.adsAccountId);
  const metricItems = getMeasurementOptions(modelFields) as SelectOption[];

  const fieldOptions = useSelectItems({ options: fieldItems });
  const extraFieldOptions = useSelectItems({ options: extraFieldItems });
  const metricOptions = useSelectItems({ options: metricItems || [] });

  const [open, setOpen] = useState(false);
  const [showMetrics, setShowMetrics] = useState(false);
  const [filter, setFilter] = useState<string | undefined>(undefined);

  const selectedKeys: MenuKey[] = (Array.isArray(value) ? value : [value]).filter(Boolean);
  const hiddenFieldKeys = useMemo(
    () =>
      filter
        ? [...fieldItems, ...extraFieldItems]
            .filter((option) => !matchMenuItem(option.label, filter))
            .map((it) => it.value)
            .filter(Boolean)
        : [],
    [filter, fieldOptions]
  );

  const hiddenMetricKeys = useMemo(
    () =>
      filter && metricItems
        ? metricItems
            .filter((option) => !matchMenuItem(option.label, filter))
            .map((it) => it.value)
            .filter(Boolean)
        : [],
    [filter, metricItems]
  );

  const fieldOptionGroups = useMemo(
    () => [{ items: fieldOptions }, { items: extraFieldOptions }],
    [fieldOptions]
  );

  const selected =
    fieldOptions?.find((it) => it.id === value) || metricOptions.find((it) => it.id === value);

  const handleOpenChange = useCallback((isOpen: boolean) => {
    if (!isOpen) {
      setShowMetrics(false);
    }
    setOpen(isOpen);
  }, []);

  const handleChange = useCallback(
    (id: MenuKey) => {
      onChange(id);
      handleOpenChange(false);
    },
    [onChange]
  );

  const handleFieldChange = useCallback(
    (id: MenuKey) => {
      if (id === METRICS_ID) {
        setShowMetrics(true);
      } else {
        handleChange(id);
      }
    },
    [handleChange]
  );

  return (
    <Dropdown
      withChevron
      size={'xs'}
      color={'tertiary'}
      wFull
      label={<SelectLabel prefix={label} selectedProperties={selected ? [selected] : []} />}
      open={open}
      onOpenChange={handleOpenChange}
      {...rest}
    >
      <DropdownMenuSearchField
        autoFocus={open}
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      {showMetrics ? (
        <DropdownMenu
          selectionMode={'single'}
          selectedKeys={selectedKeys}
          hiddenKeys={hiddenMetricKeys}
          items={metricOptions}
          withCheckMark={false}
          onAction={handleChange}
        />
      ) : (
        <DropdownMenu
          selectionMode={'single'}
          selectedKeys={selectedKeys}
          hiddenKeys={hiddenFieldKeys}
          groups={fieldOptionGroups}
          withCheckMark={false}
          onAction={handleFieldChange}
        />
      )}
    </Dropdown>
  );
};
