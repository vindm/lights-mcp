import { FC, memo } from 'react';
import { FieldGoalDirection, FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { formatValueFull } from '#/packages/model-field/utils/format/formatValueFull';
import { Skeleton, classNames } from '#/packages/ui';
import { ChangeLabel } from './ChangeLabel';
import { MetricLabel } from './MetricLabel';
import { MetricsListItemProps } from '../../types';

export const MetricsListItem: FC<MetricsListItemProps> = memo<MetricsListItemProps>((props) => {
  const {
    column,
    size = 'md',
    value,
    compareValue,
    countAdId,
    focused,
    active,
    loading = false,
    currency,
    className,
    colorScale,
    disableMetricLabelIcon
  } = props;

  if (!column && !loading) {
    return null;
  }

  const changeLabelDiff = compareValue
    ? (Number(value) - Number(compareValue)) / Number(compareValue)
    : Infinity;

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
          'metricsList__item-inner flex items-center gap-x-1 justify-between truncate transition-opacity text-gray-900',
          {
            'text-md': size === 'md',
            'text-sm': size === 'sm',
            'text-xs': size === 'xs' || size === 'xxs'
          }
        )}
      >
        {size !== 'xxs' && (
          <MetricLabel
            size={size}
            className={classNames(
              'metricsList__item-label',
              'grow whitespace-nowrap truncate transition-all delay-50 duration-200'
            )}
            name={column?.name}
            withBorder={focused}
            propertyName={column?.propertyName}
            colorScale={colorScale}
            disableMetricLabelIcon={disableMetricLabelIcon}
          />
        )}

        <div className={'flex items-center'}>
          <Skeleton
            active={loading}
            height={['xs', 'sm'].includes(size) ? '12px' : undefined}
            className={classNames('shrink-0', ['xs', 'sm'].includes(size) ? 'my-0.5' : '')}
          >
            <span
              className={classNames(
                'metricsList__item-value ml-3 shrink-0',
                size === 'xxs' && 'ml-0'
              )}
            >
              {formatValueFull(value, {
                format: loading
                  ? FieldRenderFormat.STRING
                  : (column?.renderFormat as FieldRenderFormat),
                currency,
                countAdId
              })}{' '}
            </span>
          </Skeleton>
          {size !== 'xxs' && (compareValue || compareValue === 0 || compareValue === null) ? (
            <Skeleton
              active={loading}
              height={['xs', 'sm'].includes(size) ? '12px' : undefined}
              className={classNames('shrink-0', ['xs', 'sm'].includes(size) ? 'my-0.5' : '')}
            >
              <ChangeLabel
                diff={changeLabelDiff}
                indicator={'icon'}
                previousPeriodValue={compareValue}
                className={'metricsList__item-value ml-2 min-w-[46px] text-right justify-end'}
                shouldBePositive={column?.goalDirection === FieldGoalDirection.HIGHER}
              />
            </Skeleton>
          ) : null}
        </div>
      </div>
    </div>
  );
});
