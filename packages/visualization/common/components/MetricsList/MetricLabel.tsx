import { FC, ReactNode, memo } from 'react';
import { ModelField, isSuperadsMetric } from '#/packages/model-field';
import { Icon, Skeleton, classNames } from '#/packages/ui';
import { SuperAdsIconSvg } from '#/packages/ui/src/icons/SuperAdsIcon';
import { MetricLabelIcon } from './MetricLabelIcon';
import { MetricsListItemProps } from '../../types';

export const MetricLabel: FC<{
  size?: MetricsListItemProps['size'];
  name?: ModelField['name'];
  className?: string;
  propertyName?: ModelField['propertyName'];
  colorScale?: (key: string) => string;
  withBorder?: boolean;
  disableMetricLabelIcon?: boolean;
}> = memo(
  ({ name, size, className, colorScale, propertyName, withBorder, disableMetricLabelIcon }) => {
    return (
      <div className={classNames('flex items-center gap-x-1', className)}>
        {!disableMetricLabelIcon && colorScale && propertyName ? (
          <MetricLabelIcon
            size={size}
            colorScale={colorScale}
            propertyName={propertyName}
            withBorder={withBorder}
            className='mr-1'
          />
        ) : null}

        {propertyName && isSuperadsMetric(propertyName) && !disableMetricLabelIcon ? (
          <Icon
            icon={SuperAdsIconSvg}
            iconProps={{
              className: 'w-4 h-4 p-px shrink-0 bg-secondary-200 rounded-[3.5px]'
            }}
          />
        ) : null}

        <div className={'flex flex-1 grow truncate'}>
          <Skeleton active={!name} size={size && ['xs', 'sm'].includes(size) ? '3xs' : undefined}>
            <span className={'truncate text-gray-600'}>{(name as ReactNode) || 'placehodler'}</span>
          </Skeleton>
        </div>
      </div>
    );
  }
);
