import { FC } from 'react';
import { UseReadOrganizationsResponse } from '#/packages/api/organization';
import { AvatarInitials, Button, LoaderOverlay, Skeleton, hashToId } from '#/packages/ui';
import { WorkspaceMembersStack } from '#/packages/workspace/components/WorkspaceMembersStack';
import { WorkspaceInvites } from '#/packages/workspace/queries/usePendingWorkspacesQuery/usePendingWorkspacesQuery.type';
import { useAcceptAllInvitesMutation } from '#/packages/workspace-member/queries/useAcceptAllInvitesMutation';
import { OrganizationMemberWorkspaces } from '#/src/app/(dashboard)/@settings/settings/lib/organization-member-workspaces';
import { OnboardingStepLayout } from '../OnboardingSteps/OnboardingStepLayout';

export const AcceptOrganizationWorkspacesInvitationsScreen: FC<{
  isLoading: boolean;
  organizationsList: UseReadOrganizationsResponse;
  pendingWorkspacesList: WorkspaceInvites;
}> = ({ isLoading, organizationsList, pendingWorkspacesList }) => {
  const { mutate: acceptAllInvites } = useAcceptAllInvitesMutation();

  const title =
    organizationsList.length > 3
      ? `You've been invited to join ${organizationsList.length} organizations`
      : `You've been invited to join ${organizationsList.map((org) => org.name).join(', ')}`;

  return (
    <OnboardingStepLayout title={title}>
      <div className={'relative flex flex-col flex-1 max-h-full gap-y-10 overflow-hidden pt-4'}>
        <LoaderOverlay isLoading={isLoading} />

        <div className='flex flex-col gap-2'>
          {organizationsList?.map((organization) => (
            <OrganizationWorkspacesInvitation
              organization={organization}
              isLoading={isLoading}
              pendingWorkspacesList={pendingWorkspacesList}
            />
          ))}
        </div>

        <Button
          size='lg'
          color='primary'
          weight='solid'
          className='w-full'
          onClick={() => acceptAllInvites()}
        >
          Join organizations
        </Button>
      </div>
    </OnboardingStepLayout>
  );
};

const OrganizationWorkspacesInvitation: FC<{
  organization: UseReadOrganizationsResponse[number];
  isLoading: boolean;
  pendingWorkspacesList: WorkspaceInvites;
}> = ({ organization, isLoading, pendingWorkspacesList }) => {
  return (
    <div className='border rounded p-6 flex flex-row items-center justify-between'>
      <div className='flex items-center gap-4'>
        <Skeleton active={isLoading}>
          <AvatarInitials
            picture={organization?.logo}
            id={hashToId(organization?.id)}
            size={'2xl'}
            name={organization?.name}
            className='rounded'
          />
        </Skeleton>

        <div className='flex flex-col'>
          <h3 className='font-medium text-base'>{organization.name}</h3>
          <p className='text-[11px] text-gray-500'>User</p>
        </div>
      </div>

      <div className='flex flex-row items-center gap-2'>
        <OrganizationMemberWorkspaces
          workspaces={pendingWorkspacesList
            .filter((invite) => invite.organization?.id === organization.id)
            .map((invite) => invite.workspace)}
        />

        <WorkspaceMembersStack
          workspace={{
            sampleMembers:
              pendingWorkspacesList.find((invite) => invite.organization?.id === organization.id)
                ?.organization?.sampleMembers || []
          }}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
};
