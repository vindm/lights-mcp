'use client';

import { useAllWorkspacesQuery } from '#/src/queries/useWorkspacesQuery';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useRouter } from 'next/navigation';
import React, { useEffect, useMemo, useState } from 'react';
import { AvatarInitials, Button, classNames, LoaderOverlay } from '#/packages/ui';
import AuthenticationLayout from '#/src/components/auth/AuthenticationLayout';
import { ListBox, ListBoxItem } from 'react-aria-components';
import { fetchAuthSession } from 'aws-amplify/auth';
import Navigate from '#/src/components/Navigate';

export default function AdminWorkspaces() {
  const { data, isLoading } = useAllWorkspacesQuery();
  const [workspace, setWorkspace] = useWorkspace();
  const [userSub, setUserSub] = useState<string>();
  const [redirecting, setRedirecting] = useState(Boolean(workspace));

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
          icon: it.logo ? (
            <img src={it.logo} className='h-5 w-5 rounded-full' />
          ) : (
            <AvatarInitials name={it?.name} className='bg-gray-400' />
          )
        })) || [])
      ].filter(Boolean),
    [data]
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
      User id: {userSub}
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
