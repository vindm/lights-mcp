import React from 'react';
import { Skeleton, classNames } from '#/packages/ui';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import { FieldRenderFormat, ModelField } from '#/src/types/ModelField';
import { AdsAccount } from '#/src/types/Workspace';
import { formatValueFull } from '#/src/utils/format/formatValueFull';

export const MetricsList: React.FC<{
  adsAccountId: AdsAccount['adsAccountId'];
  loading?: boolean;
  items: { key: string; value: any }[];
  modelFields?: ModelField[];
  colorScale?: (key: string, index?: number) => string;
}> = (props) => {
  const { items, adsAccountId, colorScale, loading = false } = props;

  const { data: modelFields } = useModelFieldsQuery(adsAccountId);

  return (
    <div className={'flex flex-col gap-y-2'}>
      {items.map((item) => {
        const field = modelFields?.find((it) => it.propertyName === item.key);

        return field || loading ? (
          <div key={item.key} className={'flex items-center gap-x-4 justify-between'}>
            <div className={'flex grow items-center gap-x-1'}>
              {colorScale ? (
                <div
                  className={classNames(
                    'w-4 h-4 mr-1 inline-block rounded-full',
                    `bg-${colorScale(item.key)}`
                  )}
                />
              ) : null}
              <div className={'grow'}>
                <Skeleton active={!field?.name}>
                  <span className={'text-gray-600 whitespace-nowrap'}>
                    {(field?.name || item.key) as React.ReactNode}
                  </span>
                </Skeleton>
              </div>
            </div>
            <Skeleton active={loading}>
              <span className={'ml-3 truncate'}>
                {formatValueFull(
                  item.value,
                  loading ? FieldRenderFormat.STRING : (field?.renderFormat as FieldRenderFormat)
                )}
              </span>
            </Skeleton>
          </div>
        ) : null;
      })}
    </div>
  );
};
