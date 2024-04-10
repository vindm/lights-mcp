'use client';
import { XMarkIcon } from '@heroicons/react/20/solid';
import React from 'react';
import { Tag, TagGroup, TagList } from 'react-aria-components';
import { Button, MenuKey, Skeleton, Tooltip, classNames } from '#/packages/ui';
import { MetricCard, getMetricCardDataFromField } from '#/src/components/metrics/MetricCard';
import { MetricsDropdown, MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';

type MeasurementTagsProps = {
  value?: Array<string>;
  onChange: (value: Array<string>) => void;
  className?: string;
  options: MetricsDropdownOption[];
  colorScale?: (key: string) => string;
  limit?: number;
  disabled?: boolean;
};

export const MetricsTagsPlaceholder = (props) => (
  <div className={'flex flex-1 gap-2 flex-wrap'}>
    {new Array(props.count || 3).fill('').map((v, i) => (
      <Skeleton key={i} size={'sm'} width={'96px'} />
    ))}
  </div>
);

export const MetricsTags = (props: MeasurementTagsProps) => {
  const { disabled, colorScale, limit = Infinity } = props;

  const onChange = (v: any) => {
    props.onChange(Array.from(v));
  };

  const valueAsSet = new Set<MenuKey>(props.value || []);
  const valueAsArray = (props.value || [])
    .map((v) => props.options.find((it) => (typeof it === 'string' ? it === v : it.value === v))!)
    .filter(Boolean);

  const onRemove = (keys: Set<string | number>) => {
    keys.forEach((key) => valueAsSet.delete(key as string));
    onChange(Array.from(valueAsSet));
  };

  return (
    <TagGroup
      onRemove={onRemove}
      className={classNames(props.className, 'flex flex-wrap items-start gap-2')}
    >
      <TagList
        key={valueAsArray.map((item) => colorScale?.(item.value as string)).join('')}
        className='contents'
        items={valueAsArray}
      >
        {(item) => {
          return (
            <Button
              key={item.value}
              size={'sm'}
              color='tertiary'
              id={item.value}
              isStatic
              component={Tag}
            >
              <div
                className={'flex items-center gap-2'}
                data-tooltip-id={`metric-tag-tooltip-${item.value}`}
              >
                {colorScale ? (
                  <div
                    className={`w-4 h-4 inline-block rounded-full bg-${colorScale(item.value)}`}
                  />
                ) : null}
                {item.label}
              </div>
              {disabled ? null : (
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

      {!props.disabled && (
        <>
          <MetricsDropdown
            size={'sm'}
            buttonProps={{
              'data-tooltip-id': 'metrics-menu',
              'data-tooltip-content': `Bar chart limited to ${limit} metrics`
            }}
            disabled={valueAsArray.length >= limit}
            selectedKeys={valueAsSet}
            onSelectionChange={onChange}
            options={props.options}
          />
          {valueAsArray.length >= limit ? (
            <Tooltip id={'metrics-menu'} place={'bottom'} positionStrategy={'fixed'} />
          ) : null}
        </>
      )}
    </TagGroup>
  );
};

export default MetricsTags;
