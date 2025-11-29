import { ExclamationCircleIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  useDeleteOrganization,
  useReadOrganization,
  useReadOrganizations
} from '#/packages/api/organization/api-organization';
import { useReadOrganizationMembers } from '#/packages/api/organization/api-organization-member';
import { useReadOrganizationWorkspaces } from '#/packages/api/organization/api-organization-workspace';
import {
  AvatarInitials,
  Button,
  FormField,
  Modal,
  TextInput,
  hashToId,
  pluralize
} from '#/packages/ui';
import { Workspace } from '#/packages/workspace/types/Workspace';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

interface DeleteOrganizationModalProps {
  show?: boolean;
  setOpen?: (value: boolean) => void;
}

export function DeleteOrganizationModal(props: DeleteOrganizationModalProps) {
  const router = useRouter();
  const [, setWorkspace] = useWorkspace();
  const { data: organization } = useReadOrganization();
  const { data: organizationsList = [] } = useReadOrganizations();
  const { data: organizationWorkspaces = [] } = useReadOrganizationWorkspaces({ params: {} });
  const { data: organizationMembers = [] } = useReadOrganizationMembers();
  const [nameConfirmation, setNameConfirmation] = useState('');

  const { handleSubmit } = useForm({});

  const deleteHandler = useDeleteOrganization();

  const isNameMatched = nameConfirmation === organization?.name;

  const formHandler = async () => {
    if (!isNameMatched || !organization) return;

    try {
      await deleteHandler.mutateAsync();

      const remainingOrganizations = organizationsList.filter((org) => org.id !== organization.id);

      if (remainingOrganizations.length > 0) {
        const nextOrg = remainingOrganizations[0];
        try {
          const workspaces = await httpClient.get<Workspace[]>(
            `/organizations/${nextOrg.id}/workspaces`
          );

          if (workspaces && workspaces.length > 0) {
            setWorkspace(workspaces[0], {
              redirectTo: '/',
              belongsToUser: true
            });
          }
        } catch (error) {
          console.error('Failed to switch to another organization:', error);
          router.push('/logout');
        }
      } else {
        router.push('/logout');
      }

      handleClose();
    } catch (error) {
      console.error('Failed to delete organization:', error);
    }
  };

  const handleClose = () => {
    setNameConfirmation('');
    props.setOpen?.(false);
  };

  const membersCount = organizationMembers.length;
  const workspacesCount = organizationWorkspaces.length;

  return (
    <Modal
      show={Boolean(props.show)}
      onClose={handleClose}
      title={
        <div className='flex items-center gap-2 text-red-500'>
          <ExclamationCircleIcon className='w-5 h-5' />
          Delete organization permanently?
        </div>
      }
      size='lg'
    >
      <div className='flex flex-col gap-4'>
        <p className='text-sm text-gray-800'>
          This action cannot be undone. This will permanently delete the organization, its
          workspaces and all its data. All members will lose access to the organization and its
          workspaces.
        </p>

        <div className='bg-gray-100 rounded p-4'>
          <div className='flex items-center gap-3'>
            <AvatarInitials
              id={hashToId(organization?.id)}
              size={'lg'}
              name={organization?.name}
              picture={organization?.logo}
              className='rounded'
            />
            <div>
              <p className='font-medium text-sm'>{organization?.name}</p>
              <div className='flex flex-row gap-2'>
                <p className='text-xs text-gray-600'>
                  {workspacesCount} {pluralize(workspacesCount, 'workspace')}, {membersCount}{' '}
                  {pluralize(membersCount, 'member')}
                </p>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit(formHandler)}>
          <FormField
            label={`Type the organization name (${organization?.name}) to confirm`}
            errors={[!isNameMatched && nameConfirmation ? 'Organization name does not match' : '']}
          >
            <TextInput
              type='text'
              value={nameConfirmation}
              onChange={(e) => setNameConfirmation(e.target.value)}
              placeholder='Enter organization name to confirm'
            />
          </FormField>

          <div className='flex justify-end gap-2 mt-6'>
            <Button size='md' color='neutral' weight='ghost' type='button' onClick={handleClose}>
              Cancel
            </Button>
            <Button
              size='md'
              color='destructive'
              type='submit'
              isLoading={deleteHandler.isPending}
              isDisabled={!isNameMatched}
            >
              {deleteHandler.isPending ? 'Deleting...' : 'Permanently delete organization'}
            </Button>
          </div>
        </form>
      </div>
    </Modal>
  );
}
