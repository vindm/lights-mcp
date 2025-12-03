'use client';

import { useMutation } from '@tanstack/react-query';
import { notFound, useSearchParams } from 'next/navigation';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import AuthenticationLayout from '#/packages/authentication/components/AuthenticationLayout';
import { AuthRedirecting } from '#/packages/authentication/components/AuthRedirecting';

import { SearchResultsMenu } from '#/packages/authentication/components/steps/SelectWorkspaceMenu';
import { SUBSCRIPTION_TYPE_TITLE } from '#/packages/subscription/constants/subscription-info';
import {
  AvatarInitials,
  Button,
  DropdownMenuSearchField,
  IMenuItem,
  LoaderOverlay,
  RelativeTimeStamp,
  Spinner
} from '#/packages/ui';
import { IndustryType } from '#/packages/workspace/components/IndustryType';
import {
  useAllWorkspacesQuery,
  useWorkspaceByIdQuery,
  useWorkspacesQuery
} from '#/packages/workspace/queries/useWorkspacesQuery';
import { AdSpendRange } from '#/packages/workspace/types/AdSpendRange';
import { Workspace } from '#/packages/workspace/types/Workspace';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionUserId } from '#/src/libs/session/user/useUser';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

const useCacheInvalidationMutation = () => {
  return useMutation({
    mutationFn: () => httpClient.post('/maintenance/cache-invalidation', {}),
    onSuccess: () => {
      toast.success('Cache invalidated successfully');
    },
    onError: () => {
      toast.error('Failed to invalidate cache');
    }
  });
};

const useWorkspaceOptions = (props: {
  onAction: (it: Workspace) => void;

  pageNumber: number;
  searchQuery: string;
  accumulatedWorkspaces: Workspace[];
}) => {
  const { onAction, pageNumber, searchQuery, accumulatedWorkspaces } = props;

  const ownWorkspacesQuery = useWorkspacesQuery();
  const allWorkspacesQuery = useAllWorkspacesQuery({
    pageNumber,
    query: searchQuery
  });

  const { data: ownWorkspaces } = ownWorkspacesQuery;
  const { data: allWorkspacesResponse } = allWorkspacesQuery;
  // Use accumulated workspaces for infinite scroll
  const allWorkspaces = accumulatedWorkspaces;

  const options = useMemo<IMenuItem[]>(() => {
    const uniqueItems = new Map<IMenuItem['id'], IMenuItem>();

    allWorkspaces
      ?.filter((it) => !ownWorkspaces?.find((ow) => ow.id === it.id))
      ?.forEach((it) => {
        if (!uniqueItems.has(it.id)) {
          uniqueItems.set(it.id, {
            id: it.id,
            searchKey: `${it.name} ${it.id}`,
            label: (
              <div className='flex flex-row gap-x-2 items-center justify-between w-full'>
                <div
                  className={'flex flex-1 justify-between items-center gap-x-4 truncate'}
                  onClick={() => onAction?.(it)}
                >
                  <div className='flex flex-1 flex-col max-w-full truncate justify-start'>
                    <span className='truncate text-start'>{it.name}</span>
                    <span className='text-[10px] text-gray-500 text-start truncate'>{it.id}</span>
                    <span className='text-[10px] text-gray-500 text-wrap text-start'>
                      {SUBSCRIPTION_TYPE_TITLE[it.subscriptionType]}
                      {it.industryType ? ', ' + IndustryType[it.industryType] : ''}
                      {it.adSpendRange ? ', ' + AdSpendRange[it.adSpendRange] : ''}
                    </span>
                  </div>
                  <div className={'text-[10px] text-gray-500 text-right'}>
                    <RelativeTimeStamp time={it.createdAt * 1000} />
                  </div>
                </div>
              </div>
            ),
            icon: <AvatarInitials name={it?.name} picture={it.logo} className='bg-gray-400' />
          });
        }
      });

    return uniqueItems.values().toArray();
  }, [allWorkspaces, ownWorkspaces, onAction]);

  return {
    options,
    allWorkspacesResponse,
    ownWorkspaces,
    isLoading: ownWorkspacesQuery.isLoading || allWorkspacesQuery.isLoading,
    isError: ownWorkspacesQuery.isError || allWorkspacesQuery.isError
  };
};

export default function AdminWorkspaces() {
  const searchParams = useSearchParams();

  const userId = useSessionUserId();
  const cacheInvalidationMutation = useCacheInvalidationMutation();
  const [isConfirming, setIsConfirming] = useState(false);
  const confirmTimeoutRef = useRef<NodeJS.Timeout>(null);

  const handleCacheInvalidation = useCallback(() => {
    if (isConfirming) {
      cacheInvalidationMutation.mutate();
      setIsConfirming(false);
      if (confirmTimeoutRef.current) {
        clearTimeout(confirmTimeoutRef.current);
      }
    } else {
      setIsConfirming(true);
      confirmTimeoutRef.current = setTimeout(() => {
        setIsConfirming(false);
      }, 3000);
    }
  }, [isConfirming, cacheInvalidationMutation]);

  const [workspace, setWorkspace] = useWorkspace();
  const searchParamUuid = searchParams.get('uuid');

  // Query for specific workspace if UUID is provided
  const workspaceByIdQuery = useWorkspaceByIdQuery(searchParamUuid);

  const [redirecting, setRedirecting] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [pageNumber, setPageNumber] = useState(0);

  const [accumulatedWorkspaces, setAccumulatedWorkspaces] = useState<Workspace[]>([]);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState<string>('');

  const searchTimeoutRef = useRef<NodeJS.Timeout>(null);

  const {
    options: allItems,
    allWorkspacesResponse,
    ownWorkspaces,
    isLoading,
    isError
  } = useWorkspaceOptions({
    pageNumber,
    searchQuery: debouncedSearchQuery,
    accumulatedWorkspaces,
    onAction: useCallback(
      (it: Workspace) => {
        setRedirecting(true);
        setWorkspace(it, { belongsToUser: false, redirectTo: '/' });
      },
      [setWorkspace]
    )
  });

  const handleFilterChange = useCallback((newFilter: string) => {
    const value = newFilter || '';
    setSearchQuery(value);

    // Debounce the search query
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(() => {
      setDebouncedSearchQuery(value);
    }, 300);
  }, []);

  // Effect to reset pagination when search query changes
  useEffect(() => {
    setPageNumber(0);
    setAccumulatedWorkspaces([]);
  }, [debouncedSearchQuery]);

  // Effect to accumulate workspaces when new data is loaded
  useEffect(() => {
    if (allWorkspacesResponse?.workspaces) {
      setAccumulatedWorkspaces((prev) => {
        if (pageNumber === 0) {
          // First page - replace all data
          return allWorkspacesResponse.workspaces;
        } else {
          // Subsequent pages - append new data, avoiding duplicates
          const existingIds = new Set(prev.map((w) => w.id));
          const newWorkspaces = allWorkspacesResponse.workspaces.filter(
            (w) => !existingIds.has(w.id)
          );
          return [...prev, ...newWorkspaces];
        }
      });
      setIsLoadingMore(false);
    }
  }, [allWorkspacesResponse, pageNumber]);

  // Scroll handler for infinite loading
  const handleScroll = useCallback(
    (event: React.UIEvent<HTMLDivElement>) => {
      if (isLoadingMore || !allWorkspacesResponse) return;

      const { currentTarget } = event;
      const { scrollTop, scrollHeight, clientHeight } = currentTarget;

      // Load more when scrolled to 90% of the content
      const scrollPercentage = (scrollTop + clientHeight) / scrollHeight;

      if (scrollPercentage > 0.9 && pageNumber < allWorkspacesResponse.paginationMeta.maxPage) {
        setIsLoadingMore(true);
        setPageNumber((prev) => prev + 1);
      }
    },
    [isLoadingMore, allWorkspacesResponse, pageNumber]
  );

  useEffect(() => {
    if (
      searchParamUuid &&
      workspaceByIdQuery.data &&
      ownWorkspaces?.length &&
      !workspaceByIdQuery.isLoading
    ) {
      const item = workspaceByIdQuery.data;
      setRedirecting(true);
      setWorkspace(item, {
        belongsToUser: ownWorkspaces?.some((ow) => ow.id === item.id),
        redirectTo: '/'
      });
    }
  }, [
    searchParamUuid,
    workspaceByIdQuery.data,
    workspaceByIdQuery.isLoading,
    ownWorkspaces,
    setWorkspace
  ]);

  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
      if (confirmTimeoutRef.current) {
        clearTimeout(confirmTimeoutRef.current);
      }
    };
  }, []);

  if (redirecting && workspace) {
    return <AuthRedirecting />;
  }

  if (isError) {
    return notFound();
  }

  const totalCount = allWorkspacesResponse?.paginationMeta?.count || 0;

  return (
    <AuthenticationLayout header='[ADMIN] Select your workspace'>
      <div className={'flex flex-col items-center gap-4 mb-2'}>
        <span className={'text-gray-400 text-sm'}>User id: {userId}</span>
        {allWorkspacesResponse && (
          <span className={'text-gray-400 text-xs'}>
            Showing {allItems.length} of {totalCount} workspaces
            {searchQuery && ` (filtered by "${searchQuery}")`}
          </span>
        )}
      </div>
      <DropdownMenuSearchField
        autoFocus={true}
        value={searchQuery}
        className={'w-full mb-2'}
        placeholder={'Search workspace by name or ID...'}
        aria-label={'Search workspace'}
        onChange={handleFilterChange}
      />
      <div className={'relative min-h-20'}>
        <LoaderOverlay
          isLoading={(isLoading && !isLoadingMore) || workspaceByIdQuery.isLoading || redirecting}
        />
        <SearchResultsMenu
          emptyList={searchQuery ? 'No workspaces found' : isLoading ? '' : 'No workspaces found'}
          items={allItems}
          onScroll={handleScroll}
        />
        {isLoadingMore && (
          <div className={'text-center mt-2 py-2'}>
            <Spinner size={'sm'} />
          </div>
        )}
      </div>
      <div className='border-t border-gray-200 mt-4 pt-4 flex justify-center'>
        <Button
          color={isConfirming ? 'destructive' : 'primary'}
          weight='outline'
          size='sm'
          isLoading={cacheInvalidationMutation.isPending}
          onClick={handleCacheInvalidation}
        >
          {isConfirming ? 'Are you sure?' : 'Invalidate Cache'}
        </Button>
      </div>
    </AuthenticationLayout>
  );
}
