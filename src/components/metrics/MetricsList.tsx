import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import React from 'react';
import { Skeleton, classNames } from '#/packages/ui';
import { ModelFieldsMap, useModelFields } from '#/src/hooks/useModelFields';
import { useWorkspaceAdsAccount } from '#/src/hooks/useWorkspaceAdsAccount';
import { FieldRenderFormat, ModelField } from '#/src/types/ModelField';
import { AdsAccount } from '#/src/types/Workspace';
import { formatValueFull } from '#/src/utils/format/formatValueFull';
import { formatValueShort } from '#/src/utils/format/formatValueShort';

export const MetricsList: React.FC<{
  adsAccountId: AdsAccount['id'];
  loading?: boolean;
  items: { key: string; value: any }[];
  colorScale?: (key: string, index?: number) => string;
  focusedKey: any;
  className?: string;
}> = (props) => {
  const { items, adsAccountId, colorScale, loading = false, focusedKey, className } = props;

  const { modelFieldsMap } = useModelFields(adsAccountId);
  const adsAccount = useWorkspaceAdsAccount(adsAccountId);

  return (
    <div className={classNames(className, 'flex flex-col')}>
      <LayoutGroup>
        {items.map((item) => {
          return (
            <MetricsListItem
              key={item.key}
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

export const MetricsListItem: React.FC<{
  focusedKey?: any;
  loading?: boolean;
  item: { key: string; value: any; relativeValue: number };
  modelFieldsMap?: ModelFieldsMap;
  colorScale?: (key: string) => string;
  currency?: string;
  className?: string;
}> = (props) => {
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
    <div
      className={classNames(
        className,
        // focused ? 'bg-gray-100' : '',
        !focusedKey || focused ? 'opacity-100' : `opacity-30`,
        'flex flex-col gap-y-1 p-1.5 -mx-1.5 transition-all rounded delay-300'
      )}
    >
      <div
        className={classNames('flex items-center gap-x-4 justify-between truncate transition-all')}
      >
        <MetricLabel
          className={classNames(
            'grow whitespace-nowrap',
            focused ? 'font-semibold' : 'font-medium'
          )}
          propertyName={field.propertyName}
          name={field.name}
          colorScale={colorScale}
        />
        <Skeleton active={loading}>
          <span className={'ml-3 truncate font-semibold text-black'}>
            {formatValueFull(
              item.value,
              loading ? FieldRenderFormat.STRING : (field?.renderFormat as FieldRenderFormat),
              currency
            )}
          </span>
        </Skeleton>
      </div>
    </div>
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
        'w-4 h-4 inline-block rounded-full',
        `bg-${colorScale(propertyName)}`,
        className
      )}
    />
  ) : null;
};
