'use client';
import AuthenticationLayout from '../auth/AuthenticationLayout';
import { CreateWorkspaceForm } from './CreateWorkspaceForm';

export default function CreateWorkspaceScreen() {
  return (
    <AuthenticationLayout header='Create your workspace' id={'create-workspace-page'}>
      <CreateWorkspaceForm />
    </AuthenticationLayout>
  );
}
