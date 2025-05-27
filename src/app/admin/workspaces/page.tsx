'use client';

import { notFound, useSearchParams } from 'next/navigation';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import AuthenticationLayout from '#/packages/authentication/components/AuthenticationLayout';
import { AuthRedirecting } from '#/packages/authentication/components/AuthRedirecting';
import { SearchResultsMenu } from '#/packages/authentication/components/steps/SelectWorkspaceScreen';
import {
  AvatarInitials,
  DropdownMenuSearchField,
  IMenuItem,
  LoaderOverlay,
  RelativeTimeStamp
} from '#/packages/ui';
import { useMenuSearch } from '#/packages/ui/src/components/Menu/MenuSearch/useMenuSearch';
import {
  useAllWorkspacesQuery,
  useWorkspacesQuery
} from '#/packages/workspace/queries/useWorkspacesQuery';
import { Workspace } from '#/packages/workspace/types/Workspace';
import { useSessionUserId } from '#/src/libs/session/user/useUser';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

const useWorkspaceOptions = ({ onAction }: { onAction: (workspace: Workspace) => void }) => {
  const ownWorkspacesQuery = useWorkspacesQuery();
  const allWorkspacesQuery = useAllWorkspacesQuery();
  const { data: ownWorkspaces } = ownWorkspacesQuery;
  const { data: allWorkspaces } = allWorkspacesQuery;

  const options = useMemo<IMenuItem[]>(() => {
    const uniqueItems = new Map<IMenuItem['id'], IMenuItem>();

    allWorkspaces
      ?.filter((it) => !ownWorkspaces?.find((ow) => ow.id === it.id))
      ?.sort((a, b) => b.createdAt - a.createdAt)
      ?.forEach((it) => {
        if (!uniqueItems.has(it.id)) {
          uniqueItems.set(it.id, {
            id: it.id,
            searchKey: it.name,
            label: (
              <div className={'flex flex-1 justify-between items-center gap-x-4'}>
                <div className='flex flex-1 flex-col max-w-full truncate justify-start'>
                  <span className='truncate text-start'>{it.name}</span>
                  <span className='text-[10px] text-gray-500 text-start truncate'>{it.id}</span>
                </div>
                <RelativeTimeStamp
                  className={'text-[10px] text-gray-500 text-right'}
                  time={it.createdAt * 1000}
                />
              </div>
            ),
            icon: <AvatarInitials name={it?.name} picture={it.logo} className='bg-gray-400' />,
            onClick: () => onAction?.(it)
          });
        }
      });

    return uniqueItems.values().toArray();
  }, [allWorkspaces, ownWorkspaces, onAction]);

  return {
    options,
    allWorkspaces,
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

  const [redirecting, setRedirecting] = useState(false);

  const {
    options: allItems,
    allWorkspaces,
    ownWorkspaces,
    isLoading,
    isError
  } = useWorkspaceOptions({
    onAction: useCallback((it: Workspace) => {
      setRedirecting(true);
      setWorkspace(it, { belongsToUser: false });
    }, [])
  });

  const {
    menuItems,
    filter,
    filteredKeys: hiddenKeys,
    sort,
    onFilterChange,
    handleScroll
  } = useMenuSearch<IMenuItem>(allItems);

  const handleFilterChange = useCallback((e) => onFilterChange(e?.target?.value), [onFilterChange]);

  useEffect(() => {
    if (searchParamUuid && ownWorkspaces?.length && allWorkspaces?.length && !isLoading) {
      const item = allWorkspaces.find((it) => it.id === searchParamUuid);
      if (item) {
        setRedirecting(true);
        setWorkspace(item, { belongsToUser: ownWorkspaces?.some((ow) => ow.id === item.id) });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParamUuid, allWorkspaces, ownWorkspaces, isLoading]);

  useEffect(() => {
    if (redirecting && workspace) {
      window.location.href = '/';
    }
  }, [redirecting]);

  if (redirecting && workspace) {
    return <AuthRedirecting />;
  }

  if (isError) {
    return notFound();
  }

  return (
    <AuthenticationLayout header='[ADMIN] Select your workspace'>
      <div className={'flex flex-col items-center gap-4 mb-2'}>
        <span className={'text-gray-400 text-sm'}>User id: {userId}</span>
      </div>
      <DropdownMenuSearchField
        autoFocus={true}
        value={filter}
        className={'w-full mb-2'}
        placeholder={'Search workspace by name or ID...'}
        aria-label={'Search workspace'}
        onChange={handleFilterChange}
      />
      <div className={'relative min-h-20'}>
        <LoaderOverlay isLoading={isLoading || redirecting} />
        <SearchResultsMenu
          emptyList={filter ? 'No workspaces found' : isLoading ? '' : 'No workspaces found'}
          items={menuItems}
          hiddenKeys={hiddenKeys}
          sortFn={sort}
          onScroll={handleScroll}
        />
      </div>
    </AuthenticationLayout>
  );
}
