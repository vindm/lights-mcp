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
import { Button, DropdownMenuProps, MenuKey, Tooltip, classNames } from '#/packages/ui';
import { useImmediateItemState } from '#/packages/ui/src/hooks/useImmediateItemState';
import { MetricCard, getMetricCardDataFromField } from '#/src/components/metrics/MetricCard';
import { MetricsDropdown, MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { MetricLabel } from '#/src/components/metrics/MetricsList';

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

  const [value, setValue] = useImmediateItemState<Set<Key>>(initialValue, (v) =>
    props.onChange(Array.from(v) as string[])
  );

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
      setValue(valueAsSet);
    },
    [valueAsSet, setValue]
  );

  const onReorder = useCallback(
    (target: Key, drag: Set<Key>, direction: DropPosition) => {
      const newValueAsSet = Array.from(valueAsSet);
      const targetIndex = newValueAsSet?.findIndex((item) => item === target);
      const dragIndex = newValueAsSet?.findIndex((item) => item === [...drag][0]);

      if (targetIndex === -1 || dragIndex === -1 || targetIndex === dragIndex) {
        return;
      }

      const [draggedItem] = newValueAsSet.splice(dragIndex, 1);

      let newIndex = targetIndex;

      if (direction === 'before') {
        newIndex = targetIndex - (dragIndex < targetIndex ? 1 : 0);
      } else if (direction === 'after') {
        newIndex = targetIndex + (dragIndex > targetIndex ? 1 : 0);
      }

      newValueAsSet.splice(newIndex, 0, draggedItem);

      setValue(new Set(newValueAsSet));
    },
    [valueAsSet, setValue]
  );

  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (keys) =>
      [...keys].map((key) => {
        return { 'text/plain': key as string };
      }),
    onReorder(e) {
      onReorder(e.target.key, e.keys, e.target.dropPosition);
    }
  });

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
            className={styles.listBoxItem}
          >
            <Button
              size={'sm'}
              component={'div'}
              weight='outline'
              color='white'
              className={'cursor-grab m-1 bg-white'}
            >
              <MetricLabel
                className={'text-black'}
                data-tooltip-id={`metric-tag-tooltip-${item.value}`}
                propertyName={item.value as string}
                name={item.label}
                colorScale={colorScale}
              />
              {readOnly ? null : (
                <Button
                  slot={'close'}
                  size={'sm'}
                  color={'neutral'}
                  plain
                  noBorder
                  weight={'outline'}
                  tip={{ content: 'Remove metric', place: 'bottom' }}
                  className={'-ml-1 -mr-2.5 pr-[5px] text-gray-500 hover:text-black '}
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
            selectedKeys={valueAsSet}
            onSelectionChange={setValue as DropdownMenuProps['onSelectionChange']}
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
