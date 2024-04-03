import React from 'react';
import { Skeleton, classNames } from '#/packages/ui';
import { getFullMetricValueLabel } from '#/src/components/metrics/utils';
import { FieldRenderFormat, ModelField } from '#/src/types/ModelField';

export const MetricsList: React.FC<{
  items: { key: string; value: any }[];
  loading?: boolean;
  modelFields?: ModelField[];
  colorScale?: (key: string, index?: number) => string;
}> = (props) => {
  const { items, modelFields, colorScale, loading = false } = props;

  return (
    <div className={'flex flex-col gap-y-2'}>
      {items.map((item) => (
        <MetricsListItem
          key={item.key}
          item={item}
          loading={loading}
          modelFields={modelFields}
          colorScale={colorScale}
        />
      ))}
    </div>
  );
};

export const MetricsListItem: React.FC<{
  loading?: boolean;
  item: { key: string; value: any };
  modelFields?: ModelField[];
  colorScale?: (key: string) => string;
}> = (props) => {
  const { item, modelFields, colorScale, loading = false } = props;

  const field = modelFields?.find((it) => it.propertyName === item.key);

  if (!field) {
    return null;
  }

  return (
    <div className={'flex items-center gap-x-4 justify-between'}>
      <MetricLabel
        className={'grow whitespace-nowrap'}
        propertyName={field.propertyName}
        name={field.name}
        colorScale={colorScale}
      />
      <Skeleton active={loading}>
        <span className={'ml-3 truncate font-medium text-gray-700'}>
          {getFullMetricValueLabel(
            item.value,
            loading ? FieldRenderFormat.STRING : (field?.renderFormat as FieldRenderFormat)
          )}
        </span>
      </Skeleton>
    </div>
  );
};

export const MetricLabel: React.FC<{
  name?: ModelField['name'];
  propertyName: ModelField['propertyName'];
  colorScale?: (key: string) => string;
  className?: string;
}> = (props) => {
  const { name, propertyName, colorScale } = props;

  return (
    <div className={classNames('flex items-center gap-x-2', props.className)}>
      {colorScale ? <MetricLabelIcon colorScale={colorScale} propertyName={propertyName} /> : null}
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
