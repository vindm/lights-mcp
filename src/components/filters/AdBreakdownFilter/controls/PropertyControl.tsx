import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Dropdown,
  DropdownMenu,
  DropdownMenuSearchField,
  DropdownProps,
  matchMenuItem,
  MenuKey,
  SelectLabel,
  SelectOption,
  SelectProps,
  useSelectItems,
  buildMenuItemGroups
} from '#/packages/ui';
import { METRICS_ID } from '../constants';
import type { AdsAccount } from '#/src/types/Workspace';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import { useDimensionsOptions } from '#/src/hooks/useDimensionsOptions';
import { getMeasurementOptions } from '#/src/components/metrics/utils';
import { ChevronRightIcon } from '@heroicons/react/20/solid';

const extraFieldItems: SelectOption[] = [
  {
    label: (
      <div className={'flex w-full items-center justify-between'}>
        Performance metrics <ChevronRightIcon className={'w-4 h-4'} />
      </div>
    ),
    value: METRICS_ID
  }
];

export const PropertyControl: React.FC<
  Pick<SelectProps, 'label' | 'value' | 'onChange'> &
    Omit<DropdownProps, 'children'> & {
      adsAccountId?: AdsAccount['id'];
    }
> = (props) => {
  const { label, value, adsAccountId, onChange, ...rest } = props;

  const { data: modelFields } = useModelFieldsQuery(adsAccountId);
  const metricItems = getMeasurementOptions(modelFields) as SelectOption[];
  const fieldItems = useDimensionsOptions({ adsAccountId });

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
    () => [...buildMenuItemGroups(fieldOptions), { items: extraFieldOptions }],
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

  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (showMetrics && ref.current) {
      ref.current.scrollTop = 0;
    }
  }, [showMetrics]);

  return (
    <Dropdown
      withChevron
      size={'xs'}
      color={'tertiary'}
      wFull
      label={<SelectLabel prefix={label} selectedProperties={selected ? [selected] : []} />}
      open={open}
      onOpenChange={handleOpenChange}
      popoverRef={ref}
      {...rest}
    >
      <DropdownMenuSearchField
        autoFocus={open && !showMetrics}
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
