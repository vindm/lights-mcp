'use client';
import { XMarkIcon } from '@heroicons/react/20/solid';
import React, { useCallback, useMemo, useState } from 'react';
import { Tag, TagGroup, TagGroupProps, TagList } from 'react-aria-components';
import { Button, MenuKey, Skeleton, Tooltip, classNames } from '#/packages/ui';
import { MetricCard, getMetricCardDataFromField } from '#/src/components/metrics/MetricCard';
import { MetricsDropdown, MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { MetricLabel } from '#/src/components/metrics/MetricsList';
export type MeasurementTagsProps = Pick<TagGroupProps, 'selectionMode' | 'onSelectionChange'> & {
  value?: Array<string>;
  selected?: Array<string>;
  options: MetricsDropdownOption[];
  disabled?: boolean;
  readOnly?: boolean;
  colorScale?: (key: string) => string;
  tooltipMsg?: string;
  className?: string;
  onSelect?: (value: Array<string>) => void;
  onChange: (value: Array<string>) => void;
};

export const MetricsTagsPlaceholder = (props) => (
  <div className={'flex flex-1 gap-2 flex-wrap'}>
    {new Array(props.count || 3).fill('').map((v, i) => (
      <Skeleton key={i} size={'sm'} width={'96px'} />
    ))}
  </div>
);

export const MetricsTags = React.memo((props: MeasurementTagsProps) => {
  const {
    value: initialValue,
    options,
    readOnly,
    disabled,
    colorScale,
    tooltipMsg,
    className,
    selectionMode,
    onSelectionChange
  } = props;

  const [value, setValue] = useState(initialValue);

  if (initialValue !== value) {
    setValue(initialValue);
  }

  const onChange = useCallback(
    (v: any) => {
      const value = Array.from(v) as string[];

      setValue(value);
      props.onChange(value);
    },
    [props.onChange]
  );

  const valueAsSet = useMemo(() => new Set<MenuKey>(value || []), [value]);
  const valueAsArray = useMemo(
    () =>
      (value || [])
        .map((v) => {
          const option = options.find((it) => (typeof it === 'string' ? it === v : it.value === v));

          return option ? { ...option, id: option.value } : null;
        })
        .filter(Boolean),
    [value, options]
  );

  const onRemove = useCallback(
    (keys: Set<string | number>) => {
      keys.forEach((key) => valueAsSet.delete(key as string));
      onChange(Array.from(valueAsSet));
    },
    [valueAsSet, onChange]
  );
  //
  // const onDragEnd = (result) => {
  //   // dropped outside the list
  //   if (!result.destination) {
  //     return;
  //   }
  //
  //   const items = reorder(valueAsArray, result.source.index, result.destination.index);
  //
  //   onChange(items);
  // };

  return (
    <TagGroup
      onRemove={onRemove}
      className={classNames(className, 'flex flex-wrap items-start gap-2')}
      selectionMode={selectionMode}
      onSelectionChange={onSelectionChange}
    >
      <TagList className='contents' items={valueAsArray}>
        {(item) => {
          return (
            <Button
              key={item.value}
              size={'sm'}
              color='tertiary'
              id={item.value}
              component={Tag}
              className={'cursor-default'}
            >
              <MetricLabel
                className={'text-black'}
                data-tooltip-id={`metric-tag-tooltip-${item.value}`}
                propertyName={item.value}
                name={item.label}
                colorScale={colorScale}
              />
              {readOnly ? null : (
                <Button
                  slot={'remove'}
                  size={'sm'}
                  color={'neutral'}
                  plain
                  noBorder
                  weight={'inline'}
                  tip={{ content: 'Remove metric', place: 'bottom' }}
                  className={'-ml-1 -mr-2.5 pr-[5px] text-gray-500 hover:text-black'}
                  icon={XMarkIcon}
                />
              )}
            </Button>
          );
        }}
      </TagList>
      {valueAsArray.map((item) => {
        const metricData =
          item.description &&
          getMetricCardDataFromField({
            name: item.label,
            description: item.description
          });

        return (
          <Tooltip
            key={item.value}
            id={`metric-tag-tooltip-${item.value}`}
            place={'bottom'}
            positionStrategy={'fixed'}
          >
            {metricData ? <MetricCard {...metricData} /> : null}
          </Tooltip>
        );
      })}
      {readOnly ? null : (
        <>
          <MetricsDropdown
            size={'sm'}
            buttonProps={
              tooltipMsg
                ? {
                    'data-tooltip-id': 'metrics-menu',
                    'data-tooltip-content': tooltipMsg
                  }
                : undefined
            }
            disabled={disabled}
            selectedKeys={valueAsSet}
            onSelectionChange={onChange}
            options={options}
          />
          {tooltipMsg ? (
            <Tooltip id={'metrics-menu'} place={'bottom'} positionStrategy={'fixed'} />
          ) : null}
        </>
      )}
    </TagGroup>
  );
});

export default MetricsTags;
