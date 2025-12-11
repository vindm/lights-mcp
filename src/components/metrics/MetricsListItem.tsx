import React, { FC, memo } from 'react';
import { FieldGoalDirection, FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { formatValueFull } from '#/packages/model-field/utils/format/formatValueFull';
import { Skeleton, classNames } from '#/packages/ui';
import { ChangeLabel } from './ChangeLabel';
import { MetricLabel } from './MetricLabel';
import { MetricsListItemProps } from './types';

export const MetricsListItem: FC<MetricsListItemProps> = memo<MetricsListItemProps>((props) => {
  const {
    item,
    size = 'md',
    field,
    focused,
    active,
    loading = false,
    currency,
    className,
    colorScale,
    disableMetricLabelIcon,
    withPrevValue
  } = props;

  if (!field && !loading) {
    return null;
  }

  const withCompareValue =
    item.compareValue || item.compareValue === 0 || item.compareValue === null;

  return (
    <div
      className={classNames(
        'metricsList__item flex flex-col px-3 -mx-3 transition-all border border-l-0 border-r-0 border-transparent',
        focused || active ? 'opacity-100' : 'opacity-85',
        className
      )}
    >
      <div
        className={classNames(
          'metricsList__item-inner flex items-center gap-x-4 justify-between truncate transition-opacity text-gray-900',
          {
            'text-md': size === 'md',
            'text-sm': size === 'sm',
            'text-xs': size === 'xs'
          }
        )}
      >
        <MetricLabel
          size={size}
          className={classNames(
            'metricsList__item-label',
            'grow whitespace-nowrap truncate transition-all delay-50 duration-200'
          )}
          name={field?.name}
          withBorder={focused}
          propertyName={field?.propertyName || item.key}
          colorScale={colorScale}
          disableMetricLabelIcon={disableMetricLabelIcon}
        />
        <div className={'flex items-center'}>
          <Skeleton
            active={loading}
            height={['xs', 'sm'].includes(size) ? '12px' : undefined}
            className={classNames('shrink-0', ['xs', 'sm'].includes(size) ? 'my-0.5' : '')}
          >
            <span className={classNames('metricsList__item-value ml-3 shrink-0')}>
              {withPrevValue && withCompareValue ? (
                <span className={'whitespace-nowrap'}>
                  {formatValueFull(item.compareValue, {
                    format: loading
                      ? FieldRenderFormat.STRING
                      : (field?.renderFormat as FieldRenderFormat),
                    currency,
                    countAdId: item.countAdId
                  })}
                  {' -> '}
                  {formatValueFull(item.value, {
                    format: loading
                      ? FieldRenderFormat.STRING
                      : (field?.renderFormat as FieldRenderFormat),
                    currency,
                    countAdId: item.countAdId
                  })}
                </span>
              ) : (
                formatValueFull(item.value, {
                  format: loading
                    ? FieldRenderFormat.STRING
                    : (field?.renderFormat as FieldRenderFormat),
                  currency,
                  countAdId: item.countAdId
                })
              )}
            </span>
          </Skeleton>
          {withCompareValue ? (
            <Skeleton
              active={loading}
              height={['xs', 'sm'].includes(size) ? '12px' : undefined}
              className={classNames('shrink-0', ['xs', 'sm'].includes(size) ? 'my-0.5' : '')}
            >
              <ChangeLabel
                diff={
                  item.compareValue
                    ? (item.value - item.compareValue) / item.compareValue
                    : Infinity
                }
                indicator={'icon'}
                previousPeriodValue={item.compareValue}
                className={'metricsList__item-value ml-2 min-w-[46px] text-right justify-end'}
                shouldBePositive={
                  !field?.goalDirection || field?.goalDirection === FieldGoalDirection.HIGHER
                }
              />
            </Skeleton>
          ) : null}
        </div>
      </div>

      {item.children || props.children}
    </div>
  );
});
