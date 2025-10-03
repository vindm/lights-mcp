import { useMemo } from 'react';

const normalizeKey = (key) =>
  ['style']
    .map((k) => [k, `${k}_prev`])
    .flat()
    .includes(key)
    ? `a${key}`
    : key;

export const useNormalizedDataAndColumns = (props) => {
  const { data, columns } = props;

  const finalColumns = useMemo(
    () =>
      (columns || [])
        .map((column, i, columns) => {
          column = {
            ...column,
            key: normalizeKey(column.key || `key_${i}`)
          };

          if (
            (column.key || `key_${i}`).split('_')[1] === 'prev' &&
            columns.some((c) => c.key === (column.key || `key_${i}`).split('_')[0])
          ) {
            return null;
          }

          return column;
        })
        .filter(Boolean),
    [columns]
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
