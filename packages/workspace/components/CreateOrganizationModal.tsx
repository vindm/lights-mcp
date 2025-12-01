import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { OrganizationType, useCreateOrganization } from '#/packages/api/organization';
import { LoaderOverlay, Modal } from '#/packages/ui';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { CreateOrganizationForm, CreateOrganizationFormData } from './CreateOrganizationForm';

interface CreateOrganizationModalProps {
  show?: boolean;
  setOpen?: (value: boolean) => void;
}

export default function CreateOrganizationModal(props: CreateOrganizationModalProps) {
  const navigate = useRouter();
  const [, setWorkspace] = useWorkspace();
  const [redirecting, setRedirecting] = useState(false);

  const createOrganizationMutation = useCreateOrganization({
    onSuccess: async (organization) => {
      setRedirecting(true);
      props.setOpen?.(false);
      if (organization.firstWorkspace) {
        setWorkspace(organization.firstWorkspace, {
          redirectTo: '/',
          belongsToUser: true
        });
      }

      navigate.replace('/');
    },
    onError: (error) => {
      setRedirecting(false);
      console.error('Failed to create organization:', error);
    }
  });

  const handleSubmit = async (form: CreateOrganizationFormData) => {
    await createOrganizationMutation.mutateAsync({
      payload: {
        organization: {
          name: form.name,
          type: OrganizationType.ORGANIZATION,
          website: form.website,
          adSpendRange: form.adSpendRange
        },
        workspace: {
          name: form.name
        }
      }
    });
  };

  return (
    <Modal
      show={Boolean(props.show)}
      onClose={() => props.setOpen?.(false)}
      title='Create organization'
    >
      <div className='relative'>
        <LoaderOverlay isLoading={redirecting} />
        <CreateOrganizationForm onSubmit={handleSubmit} />
      </div>
    </Modal>
  );
}
