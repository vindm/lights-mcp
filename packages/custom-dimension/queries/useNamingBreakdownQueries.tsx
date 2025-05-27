'use client';
import { UseQueryOptions, UseQueryResult, useQueries } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useEffect, useMemo, useState } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useTaggingPromptVersions } from '#/packages/custom-dimension/hooks/useTaggingPromptVersions';
import {
  AccountParams,
  buildQueryFn,
  getNamingBreakdownQueryKey
} from '#/packages/custom-dimension/queries/useNamingBreakdownQuery';
import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { useComponentInitialized } from '#/packages/ui';
import { useUserQuery } from '#/packages/user/queries/useUserQuery';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

type TQueries = UseQueryOptions<
  Promise<Partial<CustomDimension> | null>,
  AxiosError,
  Partial<CustomDimension> | null,
  [string, string, AccountParams[], string]
>[];

export const useNamingBreakdownQueries = (props: {
  adsAccounts: AdsAccount[];
  tags: string[];
  targetTag?: string;
  enabled?: boolean;
  chunkSize?: number;
  direction?: 'prev' | 'next';
  count?: number;
  preloadCount?: number;
  dependencies: any[];
}): { query: UseQueryResult<Partial<CustomDimension> | null>; tag: string }[] => {
  const {
    adsAccounts,
    tags: initialTags,
    targetTag,
    enabled = true,
    chunkSize = 4,
    direction = 'next',
    count = 4,
    preloadCount = 0,
    dependencies = []
  } = props;

  const { subscription } = useSubscription();
  const { data: user } = useUserQuery();
  const workspace = useWorkspace()?.[0];
  const ready = useComponentInitialized();

  const tags = useMemo(() => {
    return subscription?.paid ? initialTags : initialTags.slice(0, count);
  }, [initialTags, subscription?.paid, count]);

  const adsAccountParams = useMemo(
    () => adsAccounts.map(({ id, adsAccountName: name, type }) => ({ id, name, type })),
    [adsAccounts]
  );

  const [enabledIndexes, setEnabledIndexes] = useState<number[]>([]);

  const searchDirection = direction === 'prev' ? -1 : 1;
  const targetIndex = tags.indexOf(targetTag ?? '');

  const promptsConfig = useTaggingPromptVersions();

  const dimensionsQueries = useQueries<TQueries>({
    queries: tags.map((tag, index) => ({
      queryKey: getNamingBreakdownQueryKey(tag, adsAccountParams),
      queryFn: ({ queryKey }) => buildQueryFn(queryKey, user, workspace, promptsConfig),
      retry: 2,
      enabled: Boolean(user) && ready && enabled && enabledIndexes.includes(index),
      refetchOnMount: false,
      refetchOnWindowFocus: false
    }))
  });

  useEffect(() => {
    setEnabledIndexes([]);
  }, [...dependencies, adsAccounts]);

  useEffect(() => {
    if (!enabled) return;

    const alreadyEnabledSet = new Set(enabledIndexes);
    const indexesToTry: number[] = [];
    const validActiveIndexes: number[] = [];

    let i =
      targetIndex >= 0
        ? direction === 'next'
          ? targetIndex + 1
          : targetIndex - 1
        : direction === 'next'
          ? 0
          : tags.length - 1;

    let attempts = 0;
    while (attempts < tags.length && indexesToTry.length < count + preloadCount) {
      if (i < 0) {
        i = tags.length - 1;
      } else if (i >= tags.length) {
        i = 0;
      }

      const q = dimensionsQueries[i];
      const isValid = q?.isSuccess ? Boolean(q?.data) : q && !q?.isError;

      if (enabledIndexes.includes(i) && isValid) {
        validActiveIndexes.push(i);
      } else if (!alreadyEnabledSet.has(i)) {
        indexesToTry.push(i);
      }

      i += searchDirection;
      attempts++;
    }

    const missingCount = count - validActiveIndexes.length;
    if (missingCount <= 0 && preloadCount <= 0) return;

    const loadingCount = dimensionsQueries.filter(
      (q, i) => q.isLoading && enabledIndexes.includes(i)
    ).length;
    const slotsAvailable = chunkSize - loadingCount;

    const toEnable = indexesToTry.slice(0, missingCount + preloadCount).slice(0, slotsAvailable);
    if (toEnable.length > 0) {
      setEnabledIndexes((prev) => [...prev, ...toEnable]);
    }
  }, [
    dimensionsQueries,
    enabled,
    chunkSize,
    count,
    preloadCount,
    targetIndex,
    searchDirection,
    tags,
    enabledIndexes
  ]);

  const partitioned = useMemo(() => {
    const baseIndex =
      targetIndex >= 0
        ? direction === 'next'
          ? targetIndex + 1
          : targetIndex - 1
        : direction === 'next'
          ? 0
          : tags.length - 1;

    const orderedIndexes: number[] = [];
    let i = baseIndex;
    let attempts = 0;

    while (attempts < tags.length && orderedIndexes.length < count + preloadCount) {
      if (i < 0) {
        i = tags.length - 1;
      } else if (i >= tags.length) {
        i = 0;
      }

      const q = dimensionsQueries[i];
      const isValid = q.isSuccess ? Boolean(q.data?.name) : !q.isError;

      if (enabledIndexes.includes(i) && isValid) {
        orderedIndexes.push(i);
      }

      i += searchDirection;
      attempts++;
    }

    const current = [];

    for (const idx of orderedIndexes) {
      const q = dimensionsQueries[idx];
      if (current.length < count) {
        current.push({ query: q, tag: tags[idx], idx });
      }
    }

    return [...current].sort((a, b) => a.idx - b.idx);
  }, [
    dimensionsQueries,
    enabledIndexes,
    count,
    preloadCount,
    direction,
    searchDirection,
    tags,
    targetIndex
  ]);

  return partitioned;
};
