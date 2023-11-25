'use client';
import React from 'react';
import classNames from 'classnames';
import { Button as AriaButton, Tag, TagGroup, TagList } from 'react-aria-components';
import { XMarkIcon } from '@heroicons/react/20/solid';
import { DropdownMenuKey } from '#/src/components/Dropdown';
import Button from '#/src/components/Button';
import { MetricsDropdown } from '#/src/components/metrics/MetricsDropdown';
import { getMetricCardDataFromField, MetricCard } from '#/src/components/metrics/MetricCard';
import { Tooltip } from '#/src/components/Tooltip';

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
  colorScale: (value: string) => string;
  options: Array<Option>;
  disabled?: boolean;
};

export default function MetricsTags(props: MeasurementTagsProps) {
  const onChange = (v: any) => {
    props.onChange(Array.of(...v));
  };

  const valueAsSet = new Set<DropdownMenuKey>(props.value || []);
  const onRemove = (keys: Set<string | number>) => {
    keys.forEach((key) => valueAsSet.delete(key as string));
    onChange([...valueAsSet]);
  };

  const valueAsArray = (props.value || [])
    .map((v) => props.options.find((it) => (typeof it === 'string' ? it === v : it.value == v))!)
    .filter(Boolean);

  return (
    <TagGroup
      onRemove={onRemove}
      className={classNames(props.className, 'flex flex-wrap items-start gap-2')}
    >
      <TagList className='contents' items={valueAsArray}>
        {(item) => (
          <React.Fragment key={item.value}>
            <Button
              size={'xs'}
              color='tertiary'
              id={item.value}
              isStatic
              className={`metric-tag-tooltip-${item.value} cursor-default [&>div]:flex [&>div]:items-center [&>div]:gap-2`}
              component={(props) => <Tag {...props} />}
            >
              {props.colorScale ? (
                <div
                  data-tooltip-id={`metric-tag-tooltip-${item.value}`}
                  className='w-4 h-4 mr-1 inline-block rounded-full'
                  style={{ backgroundColor: props.colorScale(item.value) }}
                />
              ) : null}
              {item.label}
              <AriaButton slot='remove' className='text-gray-500 hover:text-black'>
                <XMarkIcon className='h-4 w-4' />
              </AriaButton>
            </Button>
          </React.Fragment>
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
            anchorSelect={`.metric-tag-tooltip-${item.value}`}
            place={'bottom'}
            positionStrategy={'fixed'}
          >
            {metricData ? <MetricCard {...metricData} /> : null}
          </Tooltip>
        );
      })}

      {!props.disabled && (
        <MetricsDropdown
          selectedKeys={valueAsSet}
          onSelectionChange={onChange}
          options={props.options}
        />
      )}
    </TagGroup>
  );
}
