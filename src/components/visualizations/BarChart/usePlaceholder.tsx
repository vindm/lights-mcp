import { useMemo } from 'react';

const placeholderKeys = ['key-1', 'key-2'];
const getPlaceholderData = (count, breakdown, keys = placeholderKeys) => {
  return new Array(count).fill('').map((_, i) => ({
    [breakdown]: 'placeholder' + i,
    ...keys.reduce(
      (acc, key, j) => ({
        ...acc,
        [key]: count - ((count + 3) % (i + 3)) - j + 3
      }),
      {}
    )
  }));
};
export const usePlaceholder = (props) => {
  const { count, breakdown, keys = placeholderKeys } = props;

  const placeholderData = useMemo(
    () => getPlaceholderData(count, breakdown, keys),
    [count, breakdown, keys]
  );

  return {
    data: placeholderData,
    keys
  };
};
