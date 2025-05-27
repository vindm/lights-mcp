import React, { useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Key } from 'react-aria-components';
import { IMenuItem, MenuKey } from '../types';
import { matchMenuItem } from '../utils';

export type UseMenuSearch<O extends IMenuItem | '-'> = {
  menuItems: O[];
  pageSize: number;
  setPageSize: React.Dispatch<React.SetStateAction<number>>;
  filter: string | undefined;
  filteredKeys: MenuKey[];
  sort: (a: O, b: O) => number;
  onFilterChange: (filter: string | undefined) => void;
  handleScroll: (event: React.UIEvent<HTMLDivElement>) => void;
};

const defaultMatchOptions = (options: IMenuItem[], filter: string): MenuKey[] =>
  options
    .filter((option) => !matchMenuItem(option.searchKey || option.label, filter))
    .map((option) => (option.value || option.id) as MenuKey);

const sortByMatchPriority =
  (filter?: string) =>
  (a: IMenuItem, b: IMenuItem): number => {
    const lowerFilter = filter?.toLowerCase() || '';
    const aText = a.searchKey?.toLowerCase() || (a.label as string)?.toLowerCase() || '';
    const bText = b.searchKey?.toLowerCase() || (b.label as string)?.toLowerCase() || '';

    // Scoring function with multiple conditions
    const getScore = (text: string): number => {
      if (text === lowerFilter) return 0; // Exact match (highest score)
      if (text.startsWith(lowerFilter)) return 1; // Starts with match
      if (text.includes(lowerFilter)) return 2; // Contains match
      if (matchesAcronym(text, lowerFilter)) return 3; // Acronym match
      return 4 + levenshteinDistance(text, lowerFilter) / lowerFilter.length; // Fuzzy match based on distance
    };

    // Calculate scores
    const scoreA = getScore(aText);
    const scoreB = getScore(bText);

    // Sort by score
    return scoreA - scoreB;
  };

// Helper function to check acronym match
function matchesAcronym(text: string, filter: string): boolean {
  const words = text.split(' ');
  const initials = words.map((word) => word.charAt(0)).join('');
  return initials.startsWith(filter);
}

// Levenshtein distance function for fuzzy matching
function levenshteinDistance(a: string, b: string): number {
  const matrix = Array.from({ length: b.length + 1 }, (_, i) =>
    Array(a.length + 1)
      .fill(i)
      .map((v, j) => j || v)
  );

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1, // deletion
        matrix[i][j - 1] + 1, // insertion
        matrix[i - 1][j - 1] + (b[i - 1] === a[j - 1] ? 0 : 1) // substitution
      );
    }
  }
  return matrix[b.length][a.length];
}

const EMPTY_ARR: Key[] = [];

const useMenuSearch = <Option extends IMenuItem | '-'>(
  options: Option[],
  opts?: {
    pageSize?: number;
    hiddenKeys?: MenuKey[];
    matchOptions?: (option: Option[], filter: string) => MenuKey[];
  }
): UseMenuSearch<Option> => {
  const { matchOptions = defaultMatchOptions, hiddenKeys } = opts || {};

  const [filter, setFilter] = useState<string | undefined>(undefined);
  const deferredFilter = useDeferredValue(filter);

  const [pageSize, setPageSize] = useState(opts?.pageSize || 100);

  const filteredKeys = useMemo<MenuKey[]>(() => {
    if (!deferredFilter?.trim().length) {
      return hiddenKeys || EMPTY_ARR;
    }

    let filtered = EMPTY_ARR;
    try {
      filtered = deferredFilter?.trim().length ? matchOptions(options, deferredFilter) : EMPTY_ARR;
    } catch (e) {
      console.error(e);
    }

    if (!filtered?.length) {
      return hiddenKeys || EMPTY_ARR;
    }

    return [...(hiddenKeys || EMPTY_ARR), ...filtered] as MenuKey[];
  }, [hiddenKeys, deferredFilter, options]);

  const totalItemsCount = options.length - filteredKeys.length;

  const sort = useMemo(() => sortByMatchPriority(deferredFilter), [deferredFilter]) as (
    a: Option,
    b: Option
  ) => number;

  const handleScroll = useCallback(
    (event: React.UIEvent<HTMLDivElement>) => {
      const { scrollTop, scrollHeight, clientHeight } = event.currentTarget;
      if (scrollTop + clientHeight >= scrollHeight - 5 && pageSize < totalItemsCount) {
        setPageSize((prevCount) => Math.min(prevCount + 100, totalItemsCount));
      }
    },
    [totalItemsCount, pageSize]
  );

  const menuItems = useMemo<Option[]>(
    () => options.filter((c) => !filteredKeys.includes(c.id)).slice(0, pageSize),
    [filteredKeys, pageSize, options]
  );

  useEffect(() => {
    setPageSize(opts?.pageSize || 100);
  }, [hiddenKeys, opts?.pageSize]);

  return {
    menuItems,
    pageSize,
    setPageSize,
    filter,
    filteredKeys,
    sort,
    onFilterChange: setFilter,
    handleScroll
  };
};

export { useMenuSearch, sortByMatchPriority };
