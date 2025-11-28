import { ExclamationCircleIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import React from 'react';
import { useForm } from 'react-hook-form';
import {
  useReadOrganization,
  useReadOrganizations
} from '#/packages/api/organization/api-organization';
import { useDeleteOrganizationMember } from '#/packages/api/organization/api-organization-member';
import { Button, Modal } from '#/packages/ui';
import { useUserQuery } from '#/packages/user/queries/useUserQuery';
import { Workspace } from '#/packages/workspace/types/Workspace';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

interface LeaveOrganizationModalProps {
  show?: boolean;
  setOpen?: (value: boolean) => void;
}

export function LeaveOrganizationModal(props: LeaveOrganizationModalProps) {
  const router = useRouter();
  const [, setWorkspace] = useWorkspace();
  const { data: organization } = useReadOrganization();
  const { data: organizationsList = [] } = useReadOrganizations();
  const { data: user } = useUserQuery();

  const {
    handleSubmit,
    formState: { isSubmitting }
  } = useForm({});

  const leaveHandler = useDeleteOrganizationMember();

  const formHandler = async () => {
    if (!organization || !user?.user.id) {
      console.error('Organization or user data not available');
      props.setOpen?.(false);
      return;
    }

    try {
      await leaveHandler.mutateAsync({ params: { memberId: user.user.id } });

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
    } catch (error) {
      console.error('Failed to leave organization:', error);
    } finally {
      props.setOpen?.(false);
    }
  };

  return (
    <Modal
      show={Boolean(props.show)}
      onClose={() => props.setOpen?.(false)}
      title={
        <div className='flex items-center gap-2 text-red-500'>
          <ExclamationCircleIcon className='w-5 h-5' />
          Do you want to leave this organization?
        </div>
      }
    >
      <p>
        You’ll lose access to all workspaces you are a member in this organization. For joining
        again an admin would need to invite you.
      </p>

      <form onSubmit={handleSubmit(formHandler)}>
        <div className='flex justify-end mt-8 gap-2'>
          <Button size='md' color='default' type='button' onClick={() => props.setOpen?.(false)}>
            Cancel
          </Button>
          <Button size='md' color='destructive' isLoading={isSubmitting} type='submit'>
            {isSubmitting ? 'Leaving...' : 'Leave'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
