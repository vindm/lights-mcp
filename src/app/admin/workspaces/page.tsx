'use client';

import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { fetchAuthSession } from 'aws-amplify/auth';
import { notFound, useSearchParams } from 'next/navigation';
import React, { useEffect, useMemo, useState } from 'react';
import { ListBox, ListBoxItem } from 'react-aria-components';
import AuthenticationLayout from '#/packages/authentication/components/AuthenticationLayout';
import {
  AvatarInitials,
  Button,
  LoaderOverlay,
  TextInput,
  classNames,
  matchMenuItem
} from '#/packages/ui';
import { sortByMatchPriority } from '#/packages/ui/src/components/Menu/MenuSearch/useMenuSearch';
import { useAllWorkspacesQuery } from '#/packages/workspace/queries/useWorkspacesQuery';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';

export default function AdminWorkspaces() {
  const { data, isLoading, isError } = useAllWorkspacesQuery();
  const [workspace, setWorkspace] = useWorkspace();
  const [userSub, setUserSub] = useState<string>();
  const [redirecting, setRedirecting] = useState(Boolean(workspace));
  const [filter, setFilter] = useState<string | null>(null);
  const [displayedItemsCount, setDisplayedItemsCount] = useState(100);
  const searchParams = useSearchParams();
  const searchParamUuid = searchParams.get('uuid');

  useEffect(() => {
    fetchAuthSession().then((session) => {
      setUserSub(session.userSub);
    });
  }, []);

  useEffect(() => {
    setDisplayedItemsCount(100);
  }, [data, filter]);

  const filteredItems = useMemo(() => {
    const uniqueItems = new Map();

    data?.forEach((it) => {
      if (!uniqueItems.has(it.id)) {
        uniqueItems.set(it.id, {
          id: it.id,
          label: it.name,
          icon: <AvatarInitials name={it?.name} picture={it.logo} className='bg-gray-400' />
        });
      }
    });

    return [...uniqueItems.values()].filter(
      (item) => !filter || matchMenuItem(`${item.id} ${item.label}`, filter)
    );
  }, [data, filter]);

  const totalItemsCount = filteredItems.length;

  const sortedItems = useMemo(() => {
    return [...filteredItems].sort(sortByMatchPriority(filter || ''));
  }, [filteredItems, filter]);

  const menuItems = useMemo(
    () => sortedItems.slice(0, displayedItemsCount),
    [sortedItems, displayedItemsCount]
  );

  function onSelectChange(selection: Set<string>) {
    if (selection.size > 0) {
      const item = data?.find((it) => selection.values().next().value == it.id);
      if (item) {
        setRedirecting(true);
        setWorkspace(item);
      }
    }
  }

  function handleScroll(event: React.UIEvent<HTMLDivElement>) {
    const { scrollTop, scrollHeight, clientHeight } = event.currentTarget;
    if (scrollTop + clientHeight >= scrollHeight - 5 && displayedItemsCount < totalItemsCount) {
      setDisplayedItemsCount((prevCount) => Math.min(prevCount + 100, totalItemsCount));
    }
  }

  useEffect(() => {
    if (searchParamUuid && data?.length && !isLoading) {
      const item = data.find((it) => it.id === searchParamUuid);
      if (item) {
        setRedirecting(true);
        setWorkspace(item);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParamUuid, data, isLoading]);

  useEffect(() => {
    if (redirecting) {
      window.location.href = '/';
    }
  }, [redirecting]);

  if (isError) {
    return notFound();
  }

  return (
    <AuthenticationLayout header='[ADMIN] Select your workspace'>
      <div className={'flex flex-col gap-2 mb-2'}>
        User id: {userSub}
        <TextInput
          size={'small'}
          icon={MagnifyingGlassIcon}
          placeholder={'search by name or ID'}
          value={filter || ''}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>
      <div className={'relative min-h-20'}>
        <LoaderOverlay isLoading={isLoading || redirecting} />
        {!isLoading && (
          <ListBox
            role='list'
            className={classNames(
              'w-full flex flex-col max-h-[450px] overflow-y-auto',
              'rounded-lg bg-neutral-100 p-2 mb-10 gap-1',
              'entering:animate-in entering:fade-in entering:zoom-in-95 exiting:animate-out exiting:fade-out exiting:zoom-out-95 fill-mode-forwards'
            )}
            selectionMode='single'
            onSelectionChange={onSelectChange}
            onScroll={handleScroll}
          >
            {menuItems.map((item) => (
              <Button
                component={ListBoxItem}
                id={item.id}
                key={item.id}
                className={'hover:bg-neutral-300 w-full px-2 py-2 text-sm flex gap-x-3 rounded'}
                icon={item.icon}
                textValue={item.label}
                aria-label={item.label}
              >
                <div className='flex flex-col max-w-full truncate'>
                  <span className='truncate'>{item.label}</span>
                  <span className='text-xs text-gray-500 truncate'>{item.id}</span>
                </div>
              </Button>
            ))}
          </ListBox>
        )}
      </div>
    </AuthenticationLayout>
  );
}
