'use client';
import React from 'react';
import classNames from 'classnames';
import { Button as AriaButton, Tag, TagGroup, TagList } from 'react-aria-components';
import { PlusIcon, XMarkIcon } from '@heroicons/react/20/solid';
import { Dropdown, DropdownMenu, DropdownMenuKey } from '#/src/components/Dropdown';
import Button from '#/src/components/Button';

interface Option {
  value: string;
  label: string;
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

  console.log('VALUE', props.value, props.options, valueAsArray);

  return (
    <TagGroup
      onRemove={onRemove}
      className={classNames(props.className, 'flex flex-wrap items-start gap-2')}
    >
      <TagList className='contents' items={valueAsArray}>
        {(item) => (
          <Button
            size={'xs'}
            color='tertiary'
            id={item.value}
            isStatic
            className='cursor-default [&>div]:flex [&>div]:items-center [&>div]:gap-2'
            component={Tag}
          >
            {props.colorScale ? (
              <div
                className='w-4 h-4 mr-1 inline-block rounded-full'
                style={{ backgroundColor: props.colorScale(item.value) }}
              />
            ) : null}
            {item.label}
            <AriaButton slot='remove' className='text-gray-500 hover:text-black'>
              <XMarkIcon className='h-4 w-4' />
            </AriaButton>
          </Button>
        )}
      </TagList>

      {!props.disabled && (
        <Dropdown
          color={'tertiary'}
          size={'xs'}
          buttonProps={{
            flex: true
          }}
          label={
            <>
              Add metric
              <PlusIcon className='h-4 w-4 text-gray-500' />
            </>
          }
        >
          <DropdownMenu
            selectionMode={'multiple'}
            selectedKeys={valueAsSet}
            onSelectionChange={onChange}
            items={props.options.map((option) => ({
              id: option.value,
              label: option.label
            }))}
          />
        </Dropdown>
      )}
    </TagGroup>
  );
}
