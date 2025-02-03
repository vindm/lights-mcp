import { ArrowDownIcon, ArrowUpIcon } from '@heroicons/react/20/solid';
import { LayoutGroup } from 'framer-motion';
import React from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { FieldRenderFormat, ModelField } from '#/packages/model-field/types/ModelField';
import { formatValueFull } from '#/packages/model-field/utils/format/formatValueFull';
import { formatValueShort } from '#/packages/model-field/utils/format/formatValueShort';
import { Skeleton, classNames } from '#/packages/ui';

export const MetricsList: React.FC<{
  items: { key: string; value: any }[];
  currency?: AdsAccount['currency'];
  modelFieldsMap?: ModelFieldsMap;
  colorScale?: (key: string, index?: number) => string;
  size?: MetricsListItemProps['size'];
  loading?: boolean;
  className?: string;
  ListItem?: React.FC<MetricsListItemProps>;
}> = React.memo((props) => {
  const {
    items,
    currency,
    modelFieldsMap,
    colorScale,
    loading = false,
    focusedKey,
    collapsible,
    className,
    size,
    ListItem = MetricsListItem
  } = props;

  const Component = typeof props.children === 'function' ? props.children : ListItem;

  return (
    <LayoutGroup>
      <div className={classNames(className, 'flex flex-col')}>
        {(loading && !items?.length
          ? [{ key: 'placeholder-1' }, { key: 'placeholder-2' }]
          : items
        ).map((item, i) => {
          return (
            <Component
              key={item.key}
              index={i}
              item={item}
              size={size}
              visible={!collapsible || item.key === focusedKey}
              focused={item.key === focusedKey}
              active={!focusedKey}
              field={modelFieldsMap?.get(item.key)}
              loading={loading}
              colorScale={colorScale}
              currency={currency}
            />
          );
        })}
      </div>
    </LayoutGroup>
  );
});

export interface MetricsListItemProps {
  size?: 'xs' | 'sm' | 'md';
  visible?: boolean;
  active?: boolean;
  focused?: boolean;
  loading?: boolean;
  item: { key: string; value: any };
  field?: ModelField;
  colorScale?: (key: string) => string;
  currency?: string;
  index: number;
  className?: string;
}

export const MetricsListItem: React.FC<MetricsListItemProps> = React.memo<MetricsListItemProps>(
  (props) => {
    const {
      item,
      size = 'md',
      field,
      focused,
      active,
      colorScale,
      loading = false,
      currency,
      className
    } = props;

    if (!field && !loading) {
      return null;
    }

    const diff = item.compareValue
      ? (item.value - item.compareValue) / item.compareValue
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
            withBorder={focused}
            propertyName={field?.propertyName || item.key}
            name={field?.name}
            colorScale={colorScale}
          />
          <div className={'flex items-center'}>
            <Skeleton
              active={loading}
              height={['xs', 'sm'].includes(size) ? '12px' : undefined}
              className={classNames('shrink-0', ['xs', 'sm'].includes(size) ? 'my-0.5' : '')}
            >
              <span className={classNames('metricsList__item-value ml-3 shrink-0')}>
                {formatValueFull(
                  item.value,
                  loading ? FieldRenderFormat.STRING : (field?.renderFormat as FieldRenderFormat),
                  currency
                )}{' '}
              </span>
            </Skeleton>
            {item.compareValue || item.compareValue === 0 ? (
              <Skeleton
                active={loading}
                height={['xs', 'sm'].includes(size) ? '12px' : undefined}
                className={classNames('shrink-0', ['xs', 'sm'].includes(size) ? 'my-0.5' : '')}
              >
                <ChangeLabel
                  diff={diff}
                  indicator={'icon'}
                  className={'metricsList__item-value ml-2 min-w-[46px] text-right justify-end'}
                />
              </Skeleton>
            ) : null}
          </div>
        </div>

        {item.children || props.children}
      </div>
    );
  }
);

export const ChangeLabel = (props: {
  diff: number;
  format?: FieldRenderFormat;
  indicator?: 'icon' | 'char';
  shouldBePositive?: boolean;
  className?: string;
}) => {
  const {
    diff,
    format = FieldRenderFormat.PERCENTAGE,
    indicator = 'char',
    shouldBePositive = true,
    className
  } = props;

  return (
    <div
      className={classNames(
        'inline-flex items-center justify-stretch gap-x-0.5',
        className,
        diff === 0
          ? ''
          : (diff > 0 && shouldBePositive) || (diff < 0 && !shouldBePositive)
            ? 'text-green-700'
            : 'text-red-700'
      )}
    >
      {diff === 0 ? (
        ''
      ) : diff > 0 ? (
        indicator === 'icon' ? (
          <ArrowUpIcon className={'w-3 h-3 text-inherit inline'} />
        ) : (
          '+'
        )
      ) : indicator === 'icon' ? (
        <ArrowDownIcon className={'w-3 h-3 text-inherit inline'} />
      ) : (
        '-'
      )}
      <span className={'truncate'}>
        {diff === Infinity ? '∞' : formatValueShort(Math.abs(diff), format)}
      </span>
    </div>
  );
};

export const MetricLabel: React.FC<{
  size?: MetricsListItemProps['size'];
  name?: ModelField['name'];
  withBorder?: boolean;
  propertyName?: ModelField['propertyName'];
  colorScale?: (key: string) => string;
  className?: string;
}> = React.memo((props) => {
  const { name, size, propertyName, colorScale, withBorder } = props;

  return (
    <div className={classNames('flex items-center gap-x-2', props.className)}>
      {colorScale && propertyName ? (
        <MetricLabelIcon
          size={size}
          colorScale={colorScale}
          propertyName={propertyName}
          withBorder={withBorder}
        />
      ) : null}
      <div className={'flex flex-1 grow truncate'}>
        <Skeleton active={!name} size={['xs', 'sm'].includes(size) ? '3xs' : undefined}>
          <span className={'truncate'}>{(name as React.ReactNode) || 'placehodler'}</span>
        </Skeleton>
      </div>
    </div>
  );
});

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
