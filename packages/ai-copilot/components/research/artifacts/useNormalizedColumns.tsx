import { useMemo } from 'react';
import { isDimension } from '#/packages/model-field';

const normalizeKey = (key) =>
  ['style']
    .map((k) => [k, `${k}_prev`])
    .flat()
    .includes(key)
    ? `a${key}`
    : key;

export const useNormalizedDataAndColumns = (props) => {
  const { data, columns, modelFieldsMap } = props;

  const firstItem = data?.[0];
  const baseColumns = useMemo(
    () =>
      columns ||
      Object.keys(firstItem || {})
        .map((key) =>
          modelFieldsMap?.has(key)
            ? {
                key,
                label: modelFieldsMap?.get(key).name,
                type: modelFieldsMap?.get(key).renderFormat
              }
            : null
        )
        .filter(Boolean)
        .sort((a, b) =>
          (isDimension(modelFieldsMap.get(a.key)) ? 1 : -1) >
          (isDimension(modelFieldsMap.get(b.key)) ? 1 : -1)
            ? -1
            : 1
        ),
    [columns, firstItem, modelFieldsMap]
  );

  const finalColumns = useMemo(
    () =>
      baseColumns
        .map((column, i) => {
          column = {
            ...column,
            key: normalizeKey(column.key || `key_${i}`)
          };

          if (
            (column.key || `key_${i}`).split('_')[1] === 'prev' &&
            baseColumns.some((c) => c.key === (column.key || `key_${i}`).split('_')[0])
          ) {
            return null;
          }

          return column;
        })
        .filter(Boolean),
    [baseColumns]
  );

  const finalData = useMemo(
    () =>
      (data || []).map((d) =>
        Object.keys(d).reduce((acc, key) => {
          return {
            ...acc,
            [normalizeKey(key)]: d[key]
          };
        }, {})
      ),
    [data]
  );

  return {
    columns: finalColumns,
    data: finalData
  };
};
