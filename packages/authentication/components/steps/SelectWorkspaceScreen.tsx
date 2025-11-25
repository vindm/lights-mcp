'use client';

import { keepPreviousData } from '@tanstack/react-query';
import { useFlag } from '@unleash/nextjs';
import React, { FC, useEffect, useState } from 'react';
import { useReadOrganizations } from '#/packages/api/organization';
import { AuthRedirecting } from '#/packages/authentication/components/AuthRedirecting';
import { usePendingWorkspacesQuery } from '#/packages/workspace/queries/usePendingWorkspacesQuery';
import { useWorkspacesQuery } from '#/packages/workspace/queries/useWorkspacesQuery';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { AcceptOrganizationWorkspacesInvitationsScreen } from './AcceptOrganizationWorkspacesInvitationsScreen';
import CreateWorkspaceScreen from './CreateWorkspaceScreen';
import { SelectWorkspaceMenu } from './SelectWorkspaceMenu';
import { OnboardingScreen } from '../OnboardingSteps/OnboardingScreen';

export const SelectWorkspaceScreen: FC = () => {
  const [workspace, setWorkspace] = useWorkspace();

  const isOrganizationCreationEnabled = useFlag('superads.sign-up.organization');

  const {
    data: workspacesList,
    isLoading: isLoadingWorkspaces,
    isSuccess: isSuccessWorkspaces
  } = useWorkspacesQuery();
  const {
    data: pendingWorkspacesList,
    isLoading: isLoadingPendingWorkspaces,
    isSuccess: isSuccessPendingWorkspaces
  } = usePendingWorkspacesQuery({
    placeholderData: keepPreviousData
  });
  const {
    data: organizationsList = [],
    isLoading: isLoadingOrganizationsList,
    isSuccess: isSuccessOrganizationsList
  } = useReadOrganizations();

  const isLoading = isLoadingWorkspaces || isLoadingPendingWorkspaces || isLoadingOrganizationsList;
  const isSuccess = isSuccessWorkspaces && isSuccessPendingWorkspaces && isSuccessOrganizationsList;

  const isOnlyOneWorkspaceAndNotSetCookie =
    !workspace && workspacesList?.length === 1 && pendingWorkspacesList?.length === 0;

  const [processing, setProcessing] = useState(isOnlyOneWorkspaceAndNotSetCookie);

  useEffect(() => {
    if (isOnlyOneWorkspaceAndNotSetCookie && workspacesList?.[0]) {
      setWorkspace(workspacesList?.[0], { redirectTo: '/' });
    } else {
      setProcessing(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOnlyOneWorkspaceAndNotSetCookie, workspacesList]);

  if (isLoading || processing) {
    return <AuthRedirecting />;
  }

  if (!workspace && !workspacesList?.length && !pendingWorkspacesList?.length && isSuccess) {
    return isOrganizationCreationEnabled ? <OnboardingScreen /> : <CreateWorkspaceScreen />;
  }

  if (
    pendingWorkspacesList &&
    pendingWorkspacesList?.length > 0 &&
    workspacesList?.length === 0 &&
    organizationsList?.length > 0
  ) {
    return (
      <AcceptOrganizationWorkspacesInvitationsScreen
        organizationsList={organizationsList}
        pendingWorkspacesList={pendingWorkspacesList}
        isLoading={isLoading}
      />
    );
  }

  return (
    <SelectWorkspaceMenu
      organizationsList={organizationsList}
      pendingWorkspacesList={pendingWorkspacesList}
      workspacesList={workspacesList}
      isLoading={isLoading}
    />
  );
};
