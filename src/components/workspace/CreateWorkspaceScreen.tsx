'use client';
import { useEffect } from 'react';
import { useAnalytics } from '#/src/app/analytics';
import { CreateWorkspaceForm } from './CreateWorkspaceForm';
import AuthenticationLayout from '../auth/AuthenticationLayout';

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
