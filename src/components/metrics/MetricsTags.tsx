'use client';
import React from 'react';
import classNames from '#/src/utils/classNames';
import { Button as AriaButton, Tag, TagGroup, TagList } from 'react-aria-components';
import { XMarkIcon } from '@heroicons/react/20/solid';
import { DropdownMenuKey } from '#/src/components/Dropdown';
import Button from '#/src/components/Button';
import { MetricsDropdown } from '#/src/components/metrics/MetricsDropdown';
import { getMetricCardDataFromField, MetricCard } from '#/src/components/metrics/MetricCard';
import { Tooltip } from '#/src/components/Tooltip';
import { Skeleton } from '#/src/components/Skeleton/Skeleton';

interface Option {
  value: string;
  label: string;
  description?: string;
  group?: string;
}

type MeasurementTagsProps = {
  value?: Array<string>;
  onChange: (value: Array<string>) => void;
  className?: string;
  options: Array<Option>;
  colorScale?: (key: string) => string;
  limit?: number;
  disabled?: boolean;
};

export const MetricsTagsPlaceholder = (props) => (
  <div className={'flex flex-1 gap-x-2'}>
    {new Array(props.count || 3).fill('').map((v, i) => (
      <Skeleton key={i} size={'sm'} width={'96px'} />
    ))}
  </div>
);

export default function MetricsTags(props: MeasurementTagsProps) {
  const { disabled, colorScale, limit = Infinity } = props;

  const onChange = (v: any) => {
    props.onChange(Array.of(...v));
  };

  const valueAsSet = new Set<DropdownMenuKey>(props.value || []);
  const valueAsArray = (props.value || [])
    .map((v) => props.options.find((it) => (typeof it === 'string' ? it === v : it.value == v))!)
    .filter(Boolean);

  const onRemove = (keys: Set<string | number>) => {
    keys.forEach((key) => valueAsSet.delete(key as string));
    onChange([...valueAsSet]);
  };

  return (
    <TagGroup
      onRemove={onRemove}
      className={classNames(props.className, 'flex flex-wrap items-start gap-2')}
    >
      <TagList key={colorScale} className='contents' items={valueAsArray}>
        {(item) => (
          <Button
            key={item.value}
            size={'sm'}
            color='tertiary'
            id={item.value}
            data-tooltip-id={`metric-tag-tooltip-${item.value}`}
            isStatic
            className={'cursor-default [&>div]:flex [&>div]:items-center [&>div]:gap-2'}
            component={Tag}
          >
            {colorScale ? (
              <div
                className={`w-4 h-4 mr-2 inline-block rounded-full bg-${colorScale(item.value)}`}
              />
            ) : null}
            {item.label}
            {disabled ? null : (
              <AriaButton slot='remove' className='ml-1 -mr-1 text-gray-500 hover:text-black'>
                <XMarkIcon className='h-4 w-4' />
              </AriaButton>
            )}
          </Button>
        )}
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
}
