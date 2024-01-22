import { useMemo } from 'react';
import { ChartType } from '#/src/types/ChartType';
import { FieldQuery } from '#/src/types/FieldQuery';

export const usePlaceholder = (props) => {
  const { count, breakdown, model } = props;

  const placeholderKeys = useMemo(
    () =>
      model
        ? model
            .compileForViz(ChartType.BAR)
            .fields.filter((it: FieldQuery) => !['FILTER', 'SORT'].includes(it.type))
            .map((it: FieldQuery) => it.name)
            .filter(
              (it: FieldQuery['name']) =>
                ![
                  'adsetName',
                  'campaignName',
                  'thumbnailUrl',
                  'largeThumbnailUrl',
                  'facebookPageName',
                  'countAdId',
                  'adName',
                  breakdown
                ].includes(it)
            )
        : ['key-1', 'key-2'],
    [model, breakdown]
  );

  const placeholderData = useMemo(
    () => getPlaceholderData(count, breakdown, placeholderKeys),
    [count, breakdown, placeholderKeys]
  );

  return {
    data: placeholderData,
    keys: placeholderKeys
  };
};

const getPlaceholderData = (count, breakdown, keys) => {
  return new Array(count).fill('').map((_, i) => ({
    [breakdown]: 'placeholder' + i,
    ...keys.reduce(
      (acc, key, j) => ({
        ...acc,
        [key]: (count * (i + j + 1)) / (j % 2 ? 2 : 1) / (i % 2 ? 2 : 3) - (i + j) + 1
      }),
      {}
    )
  }));
};
