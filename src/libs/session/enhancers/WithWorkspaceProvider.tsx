import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import { cookies } from 'next/headers';
import React from 'react';
import SelectWorkspaceScreen from '#/packages/authentication/components/steps/SelectWorkspaceScreen';
import { ErrorPage } from '#/src/components/ErrorPage';
import { getQueryClient } from '#/src/libs/queryClient/getQueryClient';
import { URL_FROM_PARAM } from '#/src/libs/session/consts';
import { fetchSessionWorkspace } from '#/src/libs/session/workspace/fetchSessionWorkspace';
import { fetchSessionWorkspaces } from '#/src/libs/session/workspace/fetchSessionWorkspaces';
import {
  getSessionOrganizationId,
  getSessionWorkspaceId
} from '#/src/libs/session/workspace/workspaceId';
import { WorkspaceProvider } from '#/src/libs/session/workspace/WorkspaceProvider';
import { Enhancer } from '#/src/utils/enhance';

export const WithWorkspaceProvider: Enhancer<{ isWorkspaceOptional?: boolean }> =
  (Component, opts) => async (props: any) => {
    const from = (await cookies()).get(URL_FROM_PARAM)?.value;
    const queryClient = getQueryClient();

    let workspaces;
    let workspaceId = await getSessionWorkspaceId();
    let unauthorized;
    let organizationId = await getSessionOrganizationId();

    if (!opts?.isWorkspaceOptional) {
      const query = await fetchSessionWorkspace(queryClient, {
        mandatory: false
      });

      const workspace = query.data;

      workspaceId = workspace?.id;
      organizationId = workspace?.organizationId;
      unauthorized = query.isUnauthorized;

      if (!workspace && !unauthorized) {
        const query = await fetchSessionWorkspaces(queryClient, { mandatory: false });
        workspaces = query.data;
        unauthorized = query.isUnauthorized;
      }

      if (unauthorized) {
        return (
          <ErrorPage
            title={'Session expired'}
            subtitle={`Please try to reauthenticate.`}
            fallbackURL={`/logout?${URL_FROM_PARAM}=${from ?? ''}`}
            buttonText={`Sign In`}
            status={401}
          />
        );
      }
    }

    return (
      <HydrationBoundary state={dehydrate(queryClient)}>
        <WorkspaceProvider workspaceId={workspaceId} organizationId={organizationId}>
          {workspaceId || opts?.isWorkspaceOptional ? (
            <Component {...props} />
          ) : (
            <SelectWorkspaceScreen from={from} workspaces={workspaces || []} />
          )}
        </WorkspaceProvider>
      </HydrationBoundary>
    );
  };
