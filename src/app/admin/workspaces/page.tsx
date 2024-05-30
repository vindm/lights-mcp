'use client';

import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { fetchAuthSession } from 'aws-amplify/auth';
import React, { useEffect, useMemo, useState } from 'react';
import { ListBox, ListBoxItem } from 'react-aria-components';
import {
  AvatarInitials,
  Button,
  LoaderOverlay,
  TextInput,
  classNames,
  matchMenuItem
} from '#/packages/ui';
import AuthenticationLayout from '#/src/components/auth/AuthenticationLayout';
import Navigate from '#/src/components/Navigate';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useAllWorkspacesQuery } from '#/src/queries/useWorkspacesQuery';

export default function AdminWorkspaces() {
  const { data, isLoading } = useAllWorkspacesQuery();
  const [workspace, setWorkspace] = useWorkspace();
  const [userSub, setUserSub] = useState<string>();
  const [redirecting, setRedirecting] = useState(Boolean(workspace));
  const [filter, setFilter] = useState<string | null>(null);

  useEffect(() => {
    fetchAuthSession().then((session) => {
      setUserSub(session.userSub);
    });
  }, []);

  const menuItems = useMemo(
    () =>
      [
        ...(data?.map((it) => ({
          id: it.id,
          label: it.name,
          icon: <AvatarInitials name={it?.name} picture={it.logo} className='bg-gray-400' />
        })) || [])
      ].filter((item) => item && (!filter || matchMenuItem(`${item.id} ${item.label}`, filter))),
    [data, filter]
  );

  function onSelectChange(selection: Set<string>) {
    if (selection.size > 0) {
      const item = data!.find((it) => selection.values().next().value == it.id);
      if (item) {
        setRedirecting(true);
        setWorkspace(item);
      }
    }
  }

  if (redirecting) {
    return <Navigate to='/' />;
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
      <div className={'relative'}>
        <LoaderOverlay isLoading={isLoading || redirecting} />
        {!isLoading && (
          <ListBox
            role='list'
            className={classNames(
              'w-full flex flex-col max-h-[250px] overflow-y-auto',
              'rounded-lg bg-neutral-3 p-2 mb-10 gap-1',
              'entering:animate-in entering:fade-in entering:zoom-in-95 exiting:animate-out exiting:fade-out exiting:zoom-out-95 fill-mode-forwards'
            )}
            selectionMode='single'
            onSelectionChange={onSelectChange}
          >
            {menuItems.map((item, index) => (
              <Button
                component={ListBoxItem}
                id={item.id}
                key={item.id}
                className={'hover:bg-neutral-5 w-full block px-2 py-2 text-sm flex gap-x-3 rounded'}
                icon={item.icon}
              >
                {item.label}
              </Button>
            ))}
          </ListBox>
        )}
      </div>
    </AuthenticationLayout>
  );
}
