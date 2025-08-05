'use client';

import Link from 'next/link';
import { notFound, useSearchParams } from 'next/navigation';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import AuthenticationLayout from '#/packages/authentication/components/AuthenticationLayout';
import { AuthRedirecting } from '#/packages/authentication/components/AuthRedirecting';
import { SearchResultsMenu } from '#/packages/authentication/components/steps/SelectWorkspaceScreen';
import {
  AvatarInitials,
  DropdownMenuSearchField,
  IMenuItem,
  LoaderOverlay,
  RelativeTimeStamp,
  Spinner
} from '#/packages/ui';
import {
  useAllWorkspacesQuery,
  useWorkspaceByIdQuery,
  useWorkspacesQuery
} from '#/packages/workspace/queries/useWorkspacesQuery';
import { Workspace } from '#/packages/workspace/types/Workspace';
import { useSessionUserId } from '#/src/libs/session/user/useUser';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

const useWorkspaceOptions = (props: {
  onAction: (it: Workspace) => void;
  pageSize: number;
  pageNumber: number;
  searchQuery: string;
  accumulatedWorkspaces: Workspace[];
}) => {
  const { onAction, pageSize, pageNumber, searchQuery, accumulatedWorkspaces } = props;

  const ownWorkspacesQuery = useWorkspacesQuery();
  const allWorkspacesQuery = useAllWorkspacesQuery({
    pageSize,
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
                  className={'flex flex-1 justify-between items-center gap-x-4'}
                  onClick={() => onAction?.(it)}
                >
                  <div className='flex flex-1 flex-col max-w-full truncate justify-start'>
                    <span className='truncate text-start'>{it.name}</span>
                    <span className='text-[10px] text-gray-500 text-start truncate'>{it.id}</span>
                  </div>
                  <div className={'text-[10px] text-gray-500 text-right'}>
                    <RelativeTimeStamp time={it.createdAt * 1000} />
                  </div>
                </div>

                <Link
                  href={`https://mixpanel.com/project/3168143/view/3680251/app/profile#distinct_id=${it.id}`}
                  target='_blank'
                  className='w-4 h-4'
                >
                  <svg
                    viewBox='0 0 33 32'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                    className='w-full h-full'
                  >
                    <path
                      d='M9.68474 13.0737H13.7557C12.739 12.4378 12.3587 11.5465 11.8479 9.89396L10.3205 4.23299C9.62194 1.68918 9.0487 0.479904 6.24949 0.479904H0.400801V2.00717H1.22942C2.94434 2.00717 3.13722 2.64311 3.64797 4.55097L4.98253 9.51336C5.68106 11.9319 6.76505 13.0737 9.68955 13.0737H9.68474ZM19.0988 13.0737H23.1697C26.0942 13.0737 27.1106 11.9271 27.8143 9.51336L29.1488 4.55097C29.6593 2.64311 29.9098 2.00717 31.5674 2.00717H32.396V0.479904H26.6098C23.7478 0.479904 23.1746 1.62654 22.5385 4.23299L21.0114 9.89396C20.5006 11.6091 20.1152 12.4378 19.0988 13.0737ZM13.7557 18.4167H19.0988V13.0737H13.7557V18.4167ZM0.400801 31.0106H6.24949C9.0487 31.0106 9.62194 29.8013 10.3205 27.2575L11.8479 21.5966C12.3587 19.9438 12.739 19.0527 13.7557 18.4167H9.68474C6.76024 18.4167 5.67625 19.5635 4.97773 21.9772L3.64317 26.9396C3.13241 28.8474 2.94434 29.4832 1.22461 29.4832H0.395996V31.0106H0.400801ZM26.6002 31.0106H32.3864V29.4832H31.5578C29.905 29.4832 29.6497 28.8474 29.1392 26.9396L27.8046 21.9772C27.1058 19.5587 26.0894 18.4167 23.1601 18.4167H19.0988C20.1152 19.0527 20.4862 19.8814 20.997 21.5966L22.5241 27.2575C23.1601 29.8638 23.7334 31.0106 26.5954 31.0106H26.6002Z'
                      fill='#453CD6'
                    />
                  </svg>
                </Link>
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

  const [workspace, setWorkspace] = useWorkspace();
  const searchParamUuid = searchParams.get('uuid');

  // Query for specific workspace if UUID is provided
  const workspaceByIdQuery = useWorkspaceByIdQuery(searchParamUuid);

  const [redirecting, setRedirecting] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize] = useState(20);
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
    pageSize,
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

  const handleFilterChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e?.target?.value || '';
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
    setPageNumber(1);
    setAccumulatedWorkspaces([]);
  }, [debouncedSearchQuery]);

  // Effect to accumulate workspaces when new data is loaded
  useEffect(() => {
    if (allWorkspacesResponse?.workspaces) {
      setAccumulatedWorkspaces((prev) => {
        if (pageNumber === 1) {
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
    };
  }, []);

  if (redirecting && workspace) {
    return <AuthRedirecting />;
  }

  if (isError) {
    return notFound();
  }

  const totalCount = allWorkspacesResponse?.paginationMeta.count || 0;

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
    </AuthenticationLayout>
  );
}
