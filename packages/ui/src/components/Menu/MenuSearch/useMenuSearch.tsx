import React, { useMemo, useState } from 'react';
import { IMenuItem, MenuKey } from '../types';
import { matchMenuItem } from '../utils';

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

  const filteredKeys = useMemo<MenuKey[]>(() => {
    let filtered;
    try {
      filtered = filter?.trim().length ? matchOptions(options, filter) : [];
    } catch (e) {
      console.error(e);
    }

    return [...(hiddenKeys || []), ...(filtered || [])] as MenuKey[];
  }, [hiddenKeys, filter, options]);

  return {
    filter,
    filteredKeys,
    onFilterChange: setFilter
  };
};
