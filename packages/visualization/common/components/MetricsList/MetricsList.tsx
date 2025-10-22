import { LayoutGroup } from 'framer-motion';
import { FC, memo } from 'react';
import { FieldGoalDirection, FieldRenderFormat } from '#/packages/model-field';
import { classNames } from '#/packages/ui';
import { MetricsListItem } from './MetricsListItem';
import { MetricsListProps } from '../../types';

export const MetricsList: FC<MetricsListProps> = memo(
  ({
    values,
    compareValues,
    columns,
    currency,
    colorScale,
    loading = false,
    focusedKey,
    countAdId,
    // collapsible,
    className,
    size
  }) => {
    return (
      <LayoutGroup>
        <div className={classNames(className, 'flex flex-col gap-y-1')}>
          {(loading && !columns?.length
            ? [
                {
                  propertyName: 'placeholder-1',
                  value: null,
                  name: 'placeholder-1',
                  renderFormat: FieldRenderFormat.STRING,
                  goalDirection: FieldGoalDirection.HIGHER
                },
                {
                  propertyName: 'placeholder-2',
                  value: null,
                  name: 'placeholder-2',
                  renderFormat: FieldRenderFormat.STRING,
                  goalDirection: FieldGoalDirection.HIGHER
                }
              ]
            : columns
          )?.map((column, i) => {
            return (
              <MetricsListItem
                key={column.propertyName}
                index={i}
                column={column}
                value={values?.[column.propertyName]}
                compareValue={compareValues?.[column.propertyName]}
                size={size}
                countAdId={countAdId}
                // visible={!collapsible || column.key === focusedKey}
                // focused={column.key === focusedKey}
                active={!focusedKey}
                loading={loading}
                colorScale={colorScale}
                currency={currency}
              />
            );
          })}
        </div>
      </LayoutGroup>
    );
  }
);
