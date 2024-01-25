'use client';
import React, { useContext } from 'react';
import SelectWorkspaceScreen from '#/src/components/workspace/SelectWorkspaceScreen';
import AuthenticationLayout from '#/src/components/auth/AuthenticationLayout';
import { Spinner } from '#/packages/ui';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { SessionContext } from '#/src/context/session/SessionContext';

export default function WorkspaceGate(props: { children: React.ReactNode }) {
  const [workspace] = useWorkspace();
  const session = useContext(SessionContext);

  if (session?.loading) {
    return (
      <AuthenticationLayout>
        <div className='flex items-center justify-center h-48'>
          <Spinner size={'large'} />
        </div>
      </AuthenticationLayout>
    );
  }

  if (!workspace) {
    return <SelectWorkspaceScreen />;
  }

  return props.children;
}
