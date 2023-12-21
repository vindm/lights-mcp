import React from 'react';
import { ModelFields } from '#/src/api/datamodel';
import classNames from '#/src/utils/classNames';
import { getLabelForBar } from '#/src/components/visualizations/BarChart/utils';

export const MetricsList: React.FC<{
  items: { key: string; value: any }[];
  modelFields: ModelFields[];
  colorScale?: (key: string) => string;
}> = (props) => {
  const { items, modelFields, colorScale } = props;

  return (
    <div className={'flex flex-col gap-y-2'}>
      {items.map((item) => {
        const field = modelFields?.find((it) => it.propertyName === item.key);
        return (
          <div key={item.key} className={'flex items-center gap-x-1'}>
            {colorScale ? (
              <div
                className={classNames(
                  'w-4 h-4 mr-1 inline-block rounded-full',
                  `bg-${colorScale(item.key)}`
                )}
              />
            ) : null}
            <div className={'grow text-gray-600'}>{field?.name as React.ReactNode}</div>
            <div className={'ml-3'}>{getLabelForBar(item, modelFields)}</div>
          </div>
        );
      })}
    </div>
  );
};
