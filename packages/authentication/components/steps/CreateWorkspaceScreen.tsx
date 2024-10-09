'use client';
import { useEffect } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { CreateWorkspaceForm } from '../../../workspace/components/CreateWorkspaceForm';
import AuthenticationLayout from '../AuthenticationLayout';

export default function CreateWorkspaceScreen(props) {
  const { track } = useAnalytics();

  useEffect(() => {
    track('auth.signup.create-workspace.show');
  }, []);

  return (
    <AuthenticationLayout header='Create your workspace' id={'create-workspace-page'} {...props}>
      <CreateWorkspaceForm />
    </AuthenticationLayout>
  );
}
