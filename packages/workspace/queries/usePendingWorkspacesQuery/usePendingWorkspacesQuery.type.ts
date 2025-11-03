import { WorkspaceInvite } from '#/packages/workspace/types/WorkspaceInvite';

export type WorkspaceInviteOrganization = {
  id: string;
  name: string;
  logo: string;
  sampleMemebers: {
    email: string;
    firstName: string;
    lastName: string;
    profilePictureUrl?: string;
  }[];
};

export type WorkspaceInvitesResponseWithOrganizations = {
  invites: WorkspaceInvite[];
  organizations: WorkspaceInviteOrganization[];
};

type WorkspaceInvitesResponseWihtoutOrganizations = WorkspaceInvite[];

export type WorkspaceInvitesResponse =
  | WorkspaceInvitesResponseWithOrganizations
  | WorkspaceInvitesResponseWihtoutOrganizations;

export type WorkspaceInvites = (Omit<WorkspaceInvite, 'organizationId'> & {
  organization?: WorkspaceInviteOrganization;
})[];
