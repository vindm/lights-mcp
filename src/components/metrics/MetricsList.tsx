import { LayoutGroup } from 'framer-motion';
import { FC, memo } from 'react';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { classNames } from '#/packages/ui';
import { MetricsListItem } from './MetricsListItem';
import { MetricsListProps } from './types';

export const MetricsList: FC<MetricsListProps> = memo(
  ({
    items,
    currency,
    modelFieldsMap,
    colorScale,
    loading = false,
    focusedKey,
    collapsible,
    className,
    size,
    withPrevValue,
    ListItem = MetricsListItem,
    children
  }) => {
    const Component = typeof children === 'function' ? children : ListItem;

    return (
      <LayoutGroup>
        <div className={classNames(className, 'flex flex-col gap-y-1')}>
          {(loading && !items?.length
            ? [
                { key: 'placeholder-1', value: null },
                { key: 'placeholder-2', value: null }
              ]
            : items
          )?.map((item, i) => {
            const field = modelFieldsMap?.get(item.key as Breakdown) || {};

            return (
              <Component
                key={item.key}
                index={i}
                item={item}
                size={size}
                visible={!collapsible || item.key === focusedKey}
                focused={item.key === focusedKey}
                active={!focusedKey}
                loading={loading}
                colorScale={colorScale}
                currency={currency}
                withPrevValue={withPrevValue}
                field={field}
              />
            );
          })}
        </div>
      </LayoutGroup>
    );
  }
);
