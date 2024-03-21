import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronRightIcon } from '@heroicons/react/20/solid';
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
  Button
} from '#/packages/ui';
import type { AdsAccount } from '#/src/types/Workspace';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import { useDimensionsOptions } from '#/src/hooks/useDimensionsOptions';
import { getMeasurementOptions } from '#/src/components/metrics/utils';

export const PropertyControl: React.FC<
  Pick<SelectProps, 'label' | 'value' | 'onChange'> &
    Omit<DropdownProps, 'children'> & {
      adsAccountId?: AdsAccount['id'];
    }
> = (props) => {
  const { label, value, adsAccountId, onChange, onOpenChange, ...rest } = props;

  const { data: modelFields } = useModelFieldsQuery(adsAccountId);
  const metricItems = useMemo<SelectOption[]>(
    () =>
      (getMeasurementOptions(modelFields) || []).map(({ description, ...opt }) => ({
        ...opt,
        tooltip: description
      })),
    [modelFields]
  );
  const fieldItems = useDimensionsOptions({ adsAccountId });

  const fieldOptions = useSelectItems({ options: fieldItems });
  const metricOptions = useSelectItems({ options: metricItems });

  const [open, setOpen] = useState(false);
  const [showMetrics, setShowMetrics] = useState(false);
  const [filter, setFilter] = useState<string | undefined>(undefined);

  const selectedKeys: MenuKey[] = (Array.isArray(value) ? value : [value]).filter(Boolean);
  const hiddenFieldKeys = useMemo(
    () =>
      filter
        ? fieldItems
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

  const selected =
    fieldOptions?.find((it) => it.id === value) || metricOptions.find((it) => it.id === value);

  const handleOpenChange = useCallback(
    (isOpen: boolean) => {
      if (!isOpen) {
        setShowMetrics(false);
      }
      setOpen(isOpen);
      onOpenChange?.(isOpen);
    },
    [onOpenChange]
  );

  const handleChange = useCallback(
    (id: MenuKey) => {
      onChange(id);
      handleOpenChange(false);
    },
    [onChange, handleOpenChange]
  );

  const handleFilterChange = useCallback((e) => setFilter(e.target.value), []);

  const dropLabel = useMemo(
    () => <SelectLabel prefix={label} selectedProperties={selected ? [selected] : []} />,
    [label, selected]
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
      label={dropLabel}
      open={open}
      onOpenChange={handleOpenChange}
      popoverRef={ref}
      {...rest}
    >
      <DropdownMenuSearchField value={filter} onChange={handleFilterChange} autoFocus />

      <div className={'px-2 mt-2'}>
        <Button
          size={'md'}
          color={'neutral'}
          weight={'outline'}
          className={'px-2'}
          wFull
          flex
          onClick={() => setShowMetrics((prev) => !prev)}
        >
          <div className={'flex w-full items-center justify-between gap-x-2'}>
            {showMetrics ? 'Show dimensions' : 'Show performance metrics'}
            <ChevronRightIcon className={'w-4 h-4'} />
          </div>
        </Button>
      </div>

      {showMetrics ? (
        <DropdownMenu
          selectionMode={'single'}
          selectedKeys={selectedKeys}
          hiddenKeys={hiddenMetricKeys}
          items={metricOptions}
          withCheckMark={false}
          onAction={handleChange}
          emptyList={'No matched metrics'}
        />
      ) : (
        <DropdownMenu
          selectionMode={'single'}
          selectedKeys={selectedKeys}
          hiddenKeys={hiddenFieldKeys}
          items={fieldOptions}
          withCheckMark={false}
          onAction={handleChange}
          emptyList={'No matched dimensions'}
          // className={'max-h-[auto]'}
        />
      )}
      {/*{showMetrics ? null : (*/}
      {/*  <div className={'border-t bg-white sticky bottom-0 z-10'}>*/}
      {/*    <NavButton*/}
      {/*      size={'xs'}*/}
      {/*      color={'tertiary'}*/}
      {/*      weight={'outline'}*/}
      {/*      className={'px-4 py-2.5 rounded-none'}*/}
      {/*      noBorder*/}
      {/*      flex*/}
      {/*      wFull*/}
      {/*      justify={'between'}*/}
      {/*      to={`/settings/custom-dimensions?from=${pathname}`}*/}
      {/*    >*/}
      {/*      <span>Manage dimensions</span>*/}
      {/*      <CubeIcon className={'w-4 h-4'} />*/}
      {/*    </NavButton>*/}
      {/*  </div>*/}
      {/*)}*/}
    </Dropdown>
  );
};
