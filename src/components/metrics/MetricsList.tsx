import { LayoutGroup } from 'framer-motion';
import React from 'react';
import { Skeleton, classNames } from '#/packages/ui';
import { useModelFields } from '#/src/hooks/useModelFields';
import { useWorkspaceAdsAccount } from '#/src/hooks/useWorkspaceAdsAccount';
import { AdsAccount } from '#/src/types/AdsAccount';
import { FieldRenderFormat, ModelField } from '#/src/types/ModelField';
import { formatValueFull } from '#/src/utils/format/formatValueFull';

export const MetricsList: React.FC<{
  size?: MetricsListItem['size'];
  adsAccountId?: AdsAccount['id'];
  loading?: boolean;
  items: { key: string; value: any }[];
  colorScale?: (key: string, index?: number) => string;
  focusedKey?: any;
  className?: string;
  ListItem?: React.FC<MetricsListItem>;
}> = React.memo((props) => {
  const {
    items,
    adsAccountId,
    colorScale,
    loading = false,
    focusedKey,
    className,
    size,
    ListItem = MetricsListItem
  } = props;

  const { modelFieldsMap } = useModelFields(adsAccountId);
  const adsAccount = useWorkspaceAdsAccount(adsAccountId);

  return (
    <LayoutGroup>
      <div className={classNames(className, 'flex flex-col')}>
        {items.map((item, i) => {
          return (
            <ListItem
              key={item.key}
              index={i}
              focusedKey={focusedKey}
              item={item}
              size={size}
              field={modelFieldsMap?.get(item.key)}
              loading={loading}
              colorScale={colorScale}
              currency={adsAccount?.currency}
            />
          );
        })}
      </div>
    </LayoutGroup>
  );
});

interface MetricsListItem {
  size?: 'xs' | 'sm' | 'md';
  focusedKey?: any;
  loading?: boolean;
  item: { key: string; value: any };
  field?: ModelField;
  colorScale?: (key: string) => string;
  currency?: string;
  index: number;
  className?: string;
}

export const MetricsListItem: React.FC<MetricsListItem> = React.memo((props) => {
  const {
    item,
    size = 'md',
    field,
    focusedKey,
    colorScale,
    loading = false,
    currency,
    className
  } = props;

  const focused = item.key === focusedKey;

  if (!field) {
    return null;
  }

  return (
    <div
      className={classNames(
        'flex flex-col px-3 -mx-3 transition-all border border-l-0 border-r-0 border-transparent',
        {
          [focused ? 'py-2' : 'py-1']: size === 'md',
          [focused ? 'py-2' : 'py-0.5']: size === 'xs'
        },
        className
      )}
    >
      <div
        className={classNames(
          'flex items-center gap-x-4 justify-between truncate transition-opacity text-gray-900',
          !focusedKey || focused ? 'opacity-100' : 'opacity-50'
        )}
      >
        <MetricLabel
          size={size}
          className={classNames(
            'grow whitespace-nowrap truncate transition-all delay-50 duration-200',
            focused ? 'font-semibold' : 'font-normal'
          )}
          propertyName={field.propertyName}
          name={field.name}
          colorScale={colorScale}
        />
        <Skeleton active={loading} className={'shrink-0'}>
          <span className={classNames('ml-3 shrink-0', focused ? 'font-semibold' : 'font-medium')}>
            {formatValueFull(
              item.value,
              loading ? FieldRenderFormat.STRING : (field?.renderFormat as FieldRenderFormat),
              currency
            )}
          </span>
        </Skeleton>
      </div>

      {item.children}
    </div>
  );
});

export const MetricLabel: React.FC<{
  size?: MetricsListItem['size'];
  name?: ModelField['name'];
  propertyName?: ModelField['propertyName'];
  colorScale?: (key: string) => string;
  className?: string;
}> = (props) => {
  const { name, size, propertyName, colorScale } = props;

  return (
    <div className={classNames('flex items-center gap-x-2', props.className)}>
      {colorScale && propertyName ? (
        <MetricLabelIcon size={size} colorScale={colorScale} propertyName={propertyName} />
      ) : null}
      <div className={'grow truncate'}>
        <Skeleton active={!name}>
          <span className={'truncate'}>{name as React.ReactNode}</span>
        </Skeleton>
      </div>
    </div>
  );
};

export const MetricLabelIcon: React.FC<{
  size?: MetricsListItem['size'];
  propertyName: ModelField['propertyName'];
  colorScale?: (key: string) => string;
  withBorder?: boolean;
  className?: string;
}> = (props) => {
  const { size = 'md', propertyName, colorScale, withBorder, className } = props;

  return colorScale ? (
    <div
      className={classNames(
        'inline-block rounded-full transition-all duration-300 delay-50 shrink-0 ',
        `bg-${colorScale(propertyName)}`,
        withBorder ? `border border-black/10` : '',
        {
          'w-2 h-2': size === 'xs',
          'w-3 h-3': size === 'sm',
          'w-4 h-4': size === 'md'
        },
        className
      )}
    />
  ) : null;
};
