import React, { useCallback, useState, useTransition } from 'react';
import { IMenuItem, MenuKey, matchMenuItem } from '#/packages/ui';

const defaultMatchOptions = (options: IMenuItem[], filter: string): MenuKey[] =>
  options
    .filter((option) => !matchMenuItem(option.searchKey || option.label, filter))
    .map((option) => (option.value || option.id) as MenuKey);

export const useMenuSearch = <Option extends IMenuItem>(
  options: Option[],
  opts?: {
    hiddenKeys?: MenuKey[];
    matchOptions?: (option: Option[], filter: string) => MenuKey[];
  }
) => {
  const { matchOptions = defaultMatchOptions, hiddenKeys } = opts || {};

  const [filter, setFilter] = useState<string | undefined>(undefined);
  const [filteredKeys, setFilteredKeys] = useState<string[]>([]);

  const [transitioning, startTransition] = useTransition();

  const handleFilterChange = useCallback(
    (filter: string) => {
      setFilter(filter);
      startTransition(() =>
        setFilteredKeys([
          ...(hiddenKeys || []),
          ...(filter ? matchOptions(options, filter) : options)
        ] as string[])
      );
    },
    [hiddenKeys]
  );

  return {
    filter,
    filteredKeys,
    onFilterChange: handleFilterChange
  };
};
