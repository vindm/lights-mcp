import { UseQueryOptions, UseQueryResult, useQueries } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { format } from 'date-fns';
import isEqual from 'lodash.isequal';
import { useEffect, useMemo, useState } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Breakdown, ModelField } from '#/packages/model-field';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { firstLetterUp, useComponentInitialized, useWhyDidYouUpdate } from '#/packages/ui';
import httpClient from '#/src/api/backendHttpClient';
import {
  NAMING_CONVENTION_TAGS,
  NAMING_CONVENTION_TAG_LABELS
} from '#/src/app/adgen/adNamingTags/enums';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useUserQuery } from '#/src/queries/useUserQuery';
import {
  CustomDimension,
  CustomDimensionType,
  DimensionFilterExpression
} from '#/src/types/CustomDimension';

type Suggestion = {
  name: string;
  description: string;
  expressions: DimensionFilterExpression[];
};

type AccountParams = {
  id: AdsAccount['id'];
  name: AdsAccount['adsAccountName'];
  type: AdsAccount['type'];
};

export const processNamingBreakdownResult = (
  data: Suggestion,
  { tag, adAccountIds }: { tag: string | NAMING_CONVENTION_TAGS; adAccountIds: AdsAccount['id'][] }
): Partial<CustomDimension> | null => {
  if (!data) return null;

  const baseName = data.name || NAMING_CONVENTION_TAG_LABELS[tag];

  return {
    ...data,
    name: baseName,
    propertyName: `customAi${firstLetterUp(
      baseName.toLowerCase().replace(/[^a-z0-9]/g, '')
    )}` as Breakdown,
    breakdownType: CustomDimensionType.SIMPLIFIED_EXPRESSION,
    expressions: data?.expressions.map((expression) => ({
      ...expression,
      rules: expression.rules.map((rule) => ({
        ...rule,
        adAccountIds
      }))
    })),
    tag
  };
};

const buildQueryFn = (queryKey, user, workspace): Promise<Partial<CustomDimension> | null> => {
  return httpClient
    .post(getNamingBreakdownQueryUrl(), {
      prompt: queryKey[1],
      ads_accounts: queryKey[2],
      user: {
        id: user?.user.id,
        name: [user?.user.firstName, user?.user.lastName].join(' '),
        email: user?.user.email
      },
      workspace: {
        id: workspace?.id,
        name: workspace?.name
      }
    })
    .then((res) =>
      processNamingBreakdownResult(res, {
        tag: queryKey[1],
        adAccountIds: queryKey[2].map((acc) => acc.id)
      })
    );
};

type TQueries = UseQueryOptions<
  Promise<Partial<CustomDimension> | null>,
  AxiosError,
  Partial<CustomDimension> | null,
  [string, string, AccountParams[], string]
>[];

export const getNamingBreakdownQueryKey = (
  tag: string,
  adsAccountParams: AccountParams[]
): [string, string, AccountParams[], string] => [
  'generate-dimension',
  tag,
  adsAccountParams,
  format(new Date(), 'yyyy-MM-dd')
];

export const getNamingBreakdownQueryUrl = () => `/adgen/generate-dimension`;

const MAX_CONCURRENT = 4;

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
}): {
  previous: { query: UseQueryResult<Partial<CustomDimension> | null>; tag: string }[];
  current: { query: UseQueryResult<Partial<CustomDimension> | null>; tag: string }[];
  next: { query: UseQueryResult<Partial<CustomDimension> | null>; tag: string }[];
} => {
  const {
    adsAccounts,
    tags: initialTags,
    targetTag,
    enabled = true,
    chunkSize = MAX_CONCURRENT,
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
    return subscription?.paid ? initialTags : initialTags.slice(0, 4);
  }, [initialTags, subscription?.paid]);
  const adsAccountParams = useMemo(
    () => adsAccounts.map(({ id, adsAccountName: name, type }) => ({ id, name, type })),
    [adsAccounts]
  );

  const [enabledIndexes, setEnabledIndexes] = useState<number[]>([]);

  const searchDirection = direction === 'prev' ? -1 : 1;
  const targetIndex = tags.indexOf(targetTag ?? '');

  const dimensionsQueries = useQueries<TQueries>({
    queries: tags.map((tag, index) => ({
      queryKey: getNamingBreakdownQueryKey(tag, adsAccountParams),
      queryFn: ({ queryKey }) => buildQueryFn(queryKey, user, workspace),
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

    const loadingCount = dimensionsQueries.filter((q) => q.isLoading).length;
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

    const current: typeof dimensionsQueries = [];
    const preload: typeof dimensionsQueries = [];

    for (const idx of orderedIndexes) {
      const q = dimensionsQueries[idx];
      if (current.length < count) {
        current.push({ query: q, tag: tags[idx] });
      } else if (preload.length < preloadCount) {
        preload.push({ query: q, tag: tags[idx] });
      }
    }

    return {
      previous: direction === 'prev' ? preload : [],
      current: [...current].sort(
        (a, b) => dimensionsQueries.indexOf(a.query) - dimensionsQueries.indexOf(b.query)
      ),
      next: direction === 'next' ? preload : []
    };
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
