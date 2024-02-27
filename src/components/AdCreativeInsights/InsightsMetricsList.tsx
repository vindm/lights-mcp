import React from 'react';
import { Skeleton } from '#/packages/ui';
import { getFullMetricValueLabel } from '#/src/components/metrics/utils';
import { FieldRenderFormat, ModelField } from '#/src/types/ModelField';

export const InsightsMetricsList: React.FC<{
  items: { key: string; value: any; name?: string }[];
  modelFields?: ModelField[];
  loading?: boolean;
}> = (props) => {
  const { items, modelFields, loading } = props;

  return (
    <div className={'flex flex-col gap-y-2'}>
      {items.map((item) => {
        const field = modelFields?.find((it) => it.propertyName === item.key);

        return field || loading ? (
          <InsightsMetricsListItem
            key={item.key}
            name={item.name}
            field={field}
            value={item.value}
            loading={loading}
          />
        ) : null;
      })}
    </div>
  );
};

export const InsightsMetricsListItem: React.FC<{
  field?: ModelField;
  name?: any;
  value: any;
  loading?: boolean;
}> = (props) => {
  const { field, name, value, loading } = props;

  return (
    <div className={'flex items-center gap-x-4 justify-between'}>
      <div className={'w-1/2 truncate'}>
        <Skeleton active={Boolean(loading)}>
          <span className={'text-sm text-gray-500 whitespace-nowrap'}>
            {(field?.name || field?.propertyName || name) as React.ReactNode}
          </span>
        </Skeleton>
      </div>
      <div className={'w-1/2 truncate'}>
        <Skeleton active={Boolean(loading)}>
          <span className={'text-sm truncate'}>
            {getFullMetricValueLabel(value, field?.renderFormat as FieldRenderFormat)}
          </span>
        </Skeleton>
      </div>
    </div>
  );
};

export const generatePlaceholderItems = (count: number) =>
  new Array(count).fill('').map((_, i) => ({
    key: `placeholder-${i}`,
    group: 'Performance',
    name: new Array(((i + 1) % 4) + 3).fill('ooo'),
    value: new Array(((i + 1) % 3) + 3).fill('ooo')
  }));
