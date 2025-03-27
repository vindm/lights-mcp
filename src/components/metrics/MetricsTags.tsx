'use client';

import { XMarkIcon } from '@heroicons/react/20/solid';
import React, { memo, useCallback, useMemo } from 'react';
import {
  DropPosition,
  Key,
  ListBox,
  ListBoxItem,
  ListBoxItemProps,
  ListBoxProps,
  useDragAndDrop
} from 'react-aria-components';
import { Button, MenuKey, Tooltip, classNames } from '#/packages/ui';
import { useImmediateItemState } from '#/packages/ui/src/hooks/useImmediateItemState';
import { MetricCard, getMetricCardDataFromField } from '#/src/components/metrics/MetricCard';
import { MetricLabel } from '#/src/components/metrics/MetricLabel';
import { MetricsDropdown, MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';

import styles from './styles.module.css';

export type MeasurementTagsProps = Pick<
  ListBoxProps<ListBoxItemProps>,
  'selectionMode' | 'onSelectionChange'
> & {
  value?: Set<string>;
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

export const useChips = (props) => {
  const { value: initialValue, options, onChange: initialOnChange } = props;

  const [value, onChange] = useImmediateItemState<Key[]>(initialValue, initialOnChange);

  const valueAsSet = useMemo(() => new Set<MenuKey>(value || []), [value]);
  const valueAsArray = useMemo(
    () =>
      ((value && Array.from(value)) || [])
        .map((v) => {
          const option = options.find((it) => (typeof it === 'string' ? it === v : it.value === v));

          return option ? { ...option, id: option.value } : null;
        })
        .filter(Boolean),
    [value, options]
  );

  const onRemove = useCallback(
    (key: string) => {
      valueAsSet.delete(key as string);
      onChange(Array.from(valueAsSet));
    },
    [valueAsSet, onChange]
  );

  const onReorder = useCallback(
    (target: Key, drag: Set<Key>, direction: DropPosition) => {
      const newValue = Array.from(valueAsSet);
      const targetIndex = newValue?.findIndex((item) => item === target);
      const dragIndex = newValue?.findIndex((item) => item === [...drag][0]);

      if (targetIndex === -1 || dragIndex === -1 || targetIndex === dragIndex) {
        return;
      }

      const [draggedItem] = newValue.splice(dragIndex, 1);

      let newIndex = targetIndex;

      if (direction === 'before') {
        newIndex = targetIndex - (dragIndex < targetIndex ? 1 : 0);
      } else if (direction === 'after') {
        newIndex = targetIndex + (dragIndex > targetIndex ? 1 : 0);
      }

      newValue.splice(newIndex, 0, draggedItem);

      onChange(newValue);
    },
    [valueAsSet, onChange]
  );

  return {
    value,
    valueAsSet,
    valueAsArray,
    onChange,
    onReorder,
    onRemove
  };
};

export const MetricsTags = memo((props: MeasurementTagsProps) => {
  const {
    value: initialValue,
    options,
    readOnly,
    disabled,
    colorScale,
    tooltipMsg,
    className,
    selectionMode,
    ...rest
  } = props;

  const { value, valueAsArray, onChange, onReorder, onRemove } = useChips({
    value: initialValue,
    options,
    onChange: useCallback((value) => props.onChange(Array.from(value)), [props.onChange])
  });

  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (keys) =>
      [...keys].map((key) => {
        return { 'text/plain': key as string };
      }),
    onReorder(e) {
      onReorder(e.target.key, e.keys, e.target.dropPosition);
    }
  });

  const onAction = useCallback(
    (metric: Key | Key[] | null) => {
      Array.isArray(metric) && (metric = metric[0]);
      const nextValue =
        metric && value?.includes(metric)
          ? (value || []).filter((v) => v !== metric)
          : (Array.from(new Set([...(value || []), metric].filter(Boolean))) as Key[]);

      onChange?.(nextValue);
    },
    [value, onChange]
  );

  return (
    <div className={classNames('flex flex-wrap -m-1', className, styles.listBox)}>
      <ListBox
        aria-label='Metrics tags'
        selectionMode={selectionMode}
        items={valueAsArray as { value: string; label: string }[]}
        dragAndDropHooks={dragAndDropHooks}
        className={'max-w-full contents'}
        layout='grid'
        dependencies={[colorScale, styles, onRemove]}
        {...rest}
      >
        {(item) => (
          <ListBoxItem
            key={item.value}
            id={item.value as string}
            textValue={item.label}
            className={classNames(styles.listBoxItem, 'group/list-box-item')}
          >
            <Button
              size={'sm'}
              component={'div'}
              weight='outline'
              color='white'
              className={'cursor-grab m-1 bg-white'}
            >
              <div
                className={'flex items-center'}
                data-tooltip-id={`metric-tag-tooltip-${item.value}`}
              >
                <MetricLabel
                  className={'text-black'}
                  propertyName={item.value as string}
                  name={item.label}
                  colorScale={colorScale}
                />
              </div>
              {readOnly ? null : (
                <Button
                  slot={'close'}
                  size={'sm'}
                  color={'neutral'}
                  noBorder
                  weight={'ghost'}
                  tip={{ content: 'Remove metric', place: 'bottom' }}
                  className={
                    'relative z-0 p-0.5 -ml-1 -mr-1.5 -my-0.5 text-gray-500 group-hover/button:text-gray-600 !hover:text-black hover:bg-neutral-400'
                  }
                  icon={XMarkIcon}
                  onClick={() => onRemove(item.value)}
                />
              )}
            </Button>
          </ListBoxItem>
        )}
      </ListBox>

      {valueAsArray.map((item) => {
        const metricData =
          item?.description &&
          getMetricCardDataFromField({
            name: item.label,
            description: item.description
          });

        return (
          <Tooltip
            key={item?.value}
            id={`metric-tag-tooltip-${item?.value}`}
            place={'bottom'}
            positionStrategy={'fixed'}
            className='!max-w-[240px]'
          >
            {metricData ? <MetricCard {...metricData} /> : null}
          </Tooltip>
        );
      })}

      {readOnly ? null : (
        <>
          <MetricsDropdown
            size={'sm'}
            buttonClassName='m-1'
            buttonProps={{
              'data-userflow-id': 'metrics-dropdown-button',
              ...(tooltipMsg
                ? {
                    'data-tooltip-id': 'metrics-menu',
                    'data-tooltip-content': tooltipMsg
                  }
                : undefined)
            }}
            disabled={disabled}
            selectedKeys={value}
            onAction={onAction}
            options={options}
          />

          {tooltipMsg ? (
            <Tooltip id={'metrics-menu'} place={'bottom'} positionStrategy={'fixed'} />
          ) : null}
        </>
      )}
    </div>
  );
});

export default MetricsTags;
