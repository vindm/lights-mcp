import { FC, memo } from 'react';
import { isSuperadsMetric } from '#/packages/model-field';
import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { formatValueFull } from '#/packages/model-field/utils/format/formatValueFull';
import { Skeleton, classNames } from '#/packages/ui';
import { ChangeLabel } from './ChangeLabel';
import { MetricLabel } from './MetricLabel';
import { MetricProgressBar } from './MetricProgressBar';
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
    disableMetricLabelIcon
  } = props;

  if (!field && !loading) {
    return null;
  }

  const diff = item.compareValue ? (item.value - item.compareValue) / item.compareValue : Infinity;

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
              {isSuperadsMetric({ propertyName: item.key }) ? (
                <MetricProgressBar value={item?.value} />
              ) : (
                formatValueFull(
                  item.value,
                  loading ? FieldRenderFormat.STRING : (field?.renderFormat as FieldRenderFormat),
                  currency
                )
              )}{' '}
            </span>
          </Skeleton>
          {item.compareValue || item.compareValue === 0 || item.compareValue === null ? (
            <Skeleton
              active={loading}
              height={['xs', 'sm'].includes(size) ? '12px' : undefined}
              className={classNames('shrink-0', ['xs', 'sm'].includes(size) ? 'my-0.5' : '')}
            >
              <ChangeLabel
                diff={diff}
                indicator={'icon'}
                previousPeriodValue={item.compareValue}
                className={'metricsList__item-value ml-2 min-w-[46px] text-right justify-end'}
              />
            </Skeleton>
          ) : null}
        </div>
      </div>

      {item.children || props.children}
    </div>
  );
});
