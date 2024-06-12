import { LayoutGroup, motion } from 'framer-motion';
import React from 'react';
import { Skeleton, classNames } from '#/packages/ui';
import { ModelFieldsMap, useModelFields } from '#/src/hooks/useModelFields';
import { useWorkspaceAdsAccount } from '#/src/hooks/useWorkspaceAdsAccount';
import { AdsAccount } from '#/src/types/AdsAccount';
import { FieldRenderFormat, ModelField } from '#/src/types/ModelField';
import { formatValueFull } from '#/src/utils/format/formatValueFull';

export const MetricsList: React.FC<{
  adsAccountId: AdsAccount['id'];
  loading?: boolean;
  items: { key: string; value: any }[];
  colorScale?: (key: string, index?: number) => string;
  focusedKey: any;
  className?: string;
  ListItem: React.FC<MetricsListItem>;
}> = (props) => {
  const {
    items,
    adsAccountId,
    colorScale,
    loading = false,
    focusedKey,
    className,
    ListItem = MetricsListItem
  } = props;

  const { modelFieldsMap } = useModelFields(adsAccountId);
  const adsAccount = useWorkspaceAdsAccount(adsAccountId);

  return (
    <div className={classNames(className, 'flex flex-col')}>
      <LayoutGroup>
        {items.map((item, i) => {
          return (
            <ListItem
              key={item.key}
              index={i}
              focusedKey={focusedKey}
              item={item}
              loading={loading}
              modelFieldsMap={modelFieldsMap}
              colorScale={colorScale}
              currency={adsAccount?.currency}
            />
          );
        })}
      </LayoutGroup>
    </div>
  );
};

interface MetricsListItem {
  focusedKey?: any;
  loading?: boolean;
  item: { key: string; value: any };
  modelFieldsMap?: ModelFieldsMap;
  colorScale?: (key: string) => string;
  currency?: string;
  index: number;
  className?: string;
}

export const MetricsListItem: React.FC<MetricsListItem> = (props) => {
  const {
    item,
    focusedKey,
    modelFieldsMap,
    colorScale,
    loading = false,
    currency,
    className
  } = props;

  const focused = item.key === focusedKey;

  const field = modelFieldsMap?.get(item.key);

  if (!field) {
    return null;
  }

  return (
    <motion.div
      className={classNames(
        'flex flex-col px-3 -mx-3 transition-all border border-l-0 border-r-0 border-gray-50',
        focused ? 'bg-gray-50 py-2' : 'py-1',
        className
      )}
    >
      <div className={classNames('flex items-center gap-x-4 justify-between truncate')}>
        <MetricLabel
          className={classNames(
            'grow whitespace-nowrap text-gray-700',
            focused ? 'font-semibold' : 'font-medium'
          )}
          propertyName={field.propertyName}
          name={field.name}
          colorScale={colorScale}
        />
        <Skeleton active={loading}>
          <span
            className={classNames(
              'ml-3 truncate text-gray-700',
              focused ? 'font-semibold' : 'font-medium'
            )}
          >
            {formatValueFull(
              item.value,
              loading ? FieldRenderFormat.STRING : (field?.renderFormat as FieldRenderFormat),
              currency
            )}
          </span>
        </Skeleton>
      </div>

      {item.children}
    </motion.div>
  );
};

export const MetricLabel: React.FC<{
  name?: ModelField['name'];
  propertyName?: ModelField['propertyName'];
  colorScale?: (key: string) => string;
  className?: string;
}> = (props) => {
  const { name, propertyName, colorScale } = props;

  return (
    <div className={classNames('flex items-center gap-x-2', props.className)}>
      {colorScale && propertyName ? (
        <MetricLabelIcon colorScale={colorScale} propertyName={propertyName} />
      ) : null}
      <div className={'grow'}>
        <Skeleton active={!name}>
          <span>{name as React.ReactNode}</span>
        </Skeleton>
      </div>
    </div>
  );
};

export const MetricLabelIcon: React.FC<{
  propertyName: ModelField['propertyName'];
  colorScale?: (key: string) => string;
  className?: string;
}> = (props) => {
  const { propertyName, colorScale, className } = props;

  return colorScale ? (
    <div
      className={classNames(
        'w-4 h-4 inline-block rounded-full transition-all duration-300 delay-50',
        `bg-${colorScale(propertyName)}`,
        className
      )}
    />
  ) : null;
};
