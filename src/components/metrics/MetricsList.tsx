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
  className?: string;
  ListItem?: React.FC<MetricsListItem>;
}> = React.memo((props) => {
  const {
    items,
    adsAccountId,
    colorScale,
    loading = false,
    focusedKey,
    collapsible,
    className,
    size,
    ListItem = MetricsListItem
  } = props;

  const { modelFieldsMap } = useModelFields(adsAccountId);
  const adsAccount = useWorkspaceAdsAccount(adsAccountId);

  const Component = typeof props.children === 'function' ? props.children : ListItem;

  return (
    <LayoutGroup>
      <div className={classNames(className, 'flex flex-col')}>
        {items.map((item, i) => {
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

export const MetricsListItem: React.FC<MetricsListItem> = React.memo<MetricsListItem>((props) => {
  const {
    item,
    size = 'md',
    field,
    focused,
    active,
    visible,
    colorScale,
    loading = false,
    currency,
    className
  } = props;

  if (!field) {
    return null;
  }

  return (
    <div
      className={classNames(
        'flex flex-col px-3 -mx-3 transition-all border border-l-0 border-r-0 border-transparent',
        focused || active ? 'opacity-100' : 'opacity-60',
        className
      )}
    >
      <div
        className={classNames(
          'flex items-center gap-x-4 justify-between truncate transition-opacity text-gray-900'
        )}
      >
        <MetricLabel
          size={size}
          className={classNames(
            'grow whitespace-nowrap truncate transition-all delay-50 duration-200',
            focused ? 'font-semibold' : 'font-medium'
          )}
          withBorder={focused}
          propertyName={field.propertyName}
          name={field.name}
          colorScale={colorScale}
        />
        <Skeleton active={loading} className={'shrink-0'}>
          <span
            className={classNames('ml-3 shrink-0', focused ? 'font-semibold' : 'font-semibold')}
          >
            {formatValueFull(
              item.value,
              loading ? FieldRenderFormat.STRING : (field?.renderFormat as FieldRenderFormat),
              currency
            )}
          </span>
        </Skeleton>
      </div>

      {item.children || props.children}
    </div>
  );
});

export const MetricLabel: React.FC<{
  size?: MetricsListItem['size'];
  name?: ModelField['name'];
  withBorder?: boolean;
  propertyName?: ModelField['propertyName'];
  colorScale?: (key: string) => string;
  className?: string;
}> = (props) => {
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
        withBorder ? `border border-black/50` : '',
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
