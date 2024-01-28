import { useMemo } from 'react';
import { ChartType } from '#/src/types/ChartType';
import { FieldQuery } from '#/src/types/FieldQuery';

export const usePlaceholder = (props) => {
  const { count, breakdown, model } = props;

  const placeholderKeys = useMemo(
    () =>
      model
        ? model
            .compileForViz(ChartType.GALLERY)
            .fields.filter((it: FieldQuery) => !['FILTER', 'SORT'].includes(it.type))
            .map((it: FieldQuery) => it.name)
            .filter(
              (it: FieldQuery['name']) =>
                ![
                  'thumbnailUrl',
                  'countAdId',
                  'adName',
                  'largeThumbnailUrl',
                  'assetType',
                  breakdown
                ].includes(it)
            )
        : ['key-1', 'key-2'],
    [model, breakdown]
  );

  const placeholderData = useMemo(
    () =>
      getPlaceholderData(count, breakdown, placeholderKeys, model.modelData.config.selectedRows),
    [count, breakdown, placeholderKeys, model.modelData.config.selectedRows]
  );

  return {
    data: placeholderData,
    keys: placeholderKeys
  };
};

const getPlaceholderData = (count, breakdown, keys, visualizedItems) => {
  return new Array(count).fill('').map((_, i) => ({
    [breakdown]: visualizedItems?.[i] || `placeholder-${i}`,
    ...keys.reduce(
      (acc, key, j) => ({
        ...acc,
        [key]: new Array(4 + (j % 3) * 2).fill(' ').join('-')
      }),
      {}
    )
  }));
};
