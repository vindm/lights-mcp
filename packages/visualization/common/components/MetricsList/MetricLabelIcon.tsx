import { ModelField } from '#/packages/model-field';
import { classNames } from '#/packages/ui';
import { MetricsListItemProps } from '../../types';

export const MetricLabelIcon: React.FC<{
  size?: MetricsListItemProps['size'];
  propertyName: ModelField['propertyName'];
  colorScale?: (key: string) => string;
  withBorder?: boolean;
  className?: string;
}> = (props) => {
  const { size = 'md', propertyName, colorScale, withBorder, className } = props;

  return colorScale ? (
    <div
      className={classNames(
        'inline-block rounded-full transition-all duration-300 delay-50 shrink-0',
        `bg-${colorScale(propertyName)}`,
        withBorder ? `border border-black/50` : '',
        {
          'w-2 h-2': size === 'xs' || size === 'sm',
          'w-4 h-4': size === 'md'
        },
        className
      )}
    />
  ) : null;
};
