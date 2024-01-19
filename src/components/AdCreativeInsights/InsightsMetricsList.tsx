import React from 'react';
import { Skeleton } from '#/packages/ui';
import { ModelFields } from '#/src/api/datamodel';
import { getFullMetricValueLabel } from '#/src/components/metrics/utils';
import { FieldRenderFormat } from '#/src/types/ModelField';

export const InsightsMetricsList: React.FC<{
  items: { key: string; value: any; name?: string }[];
  modelFields?: ModelFields[];
  loading?: boolean;
}> = (props) => {
  const { items, modelFields, loading } = props;

  return (
    <div className={'flex flex-col gap-y-2'}>
      {items.map((item) => {
        const field = modelFields?.find((it) => it.propertyName === item.key);

        return field || loading ? (
          <div key={item.key} className={'flex items-center gap-x-4 justify-between'}>
            <div className={'w-1/2 truncate'}>
              <Skeleton active={Boolean(loading)}>
                <span className={'text-sm text-gray-500 whitespace-nowrap'}>
                  {(field?.name || item.name || item.key) as React.ReactNode}
                </span>
              </Skeleton>
            </div>
            <div className={'w-1/2 truncate'}>
              <Skeleton active={Boolean(loading)}>
                <span className={'text-sm truncate'}>
                  {getFullMetricValueLabel(item.value, field?.renderFormat as FieldRenderFormat)}
                </span>
              </Skeleton>
            </div>
          </div>
        ) : null;
      })}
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
