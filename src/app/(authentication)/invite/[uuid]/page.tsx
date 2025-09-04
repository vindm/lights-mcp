'use client';

import { getCurrentUser } from '@aws-amplify/auth';
import { ExclamationCircleIcon } from '@heroicons/react/20/solid';
import { useRouter } from 'next/navigation';
import React, { use, useEffect } from 'react';
import { useAnalytics } from '#/packages/analytics';
import AuthenticationLayout from '#/packages/authentication/components/AuthenticationLayout';
import { AuthLoading } from '#/packages/authentication/components/AuthLoading';
import { Alert } from '#/packages/ui';
import { useAcceptInviteMutation } from '#/packages/workspace-member/queries/useAcceptInviteMutation';
import { useInviteMemberQuery } from '#/packages/workspace-member/queries/useInviteMemberQuery';
import { getInviteUrl } from '#/src/app/(authentication)/invite/[uuid]/getInviteUrl';
import { useUser } from '#/src/libs/session/user/useUser';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

interface PageProps {
  params: Promise<{ uuid: string }>;
}

export default function Page(props: PageProps) {
  const params = use(props.params);
  const uuid = params.uuid;

  const { data, isSuccess, error: fetchingError } = useInviteMemberQuery(uuid);
  const router = useRouter();
  const acceptInvite = useAcceptInviteMutation();
  const analytics = useAnalytics();
  const setWorkspace = useWorkspace()[1];
  const setUser = useUser()[1];

  const successFunction = async () => {
    if (!isSuccess) {
      return;
    }

    // check if user is logged in
    const user = await getCurrentUser().catch(() => null);

    if (!user) {
      // user not logged in,
      if (data.existingUser) {
        return router.replace(`${getInviteUrl(uuid)}/login`);
      } else {
        return router.replace(`${getInviteUrl(uuid)}/signup`);
      }
    }

    if (data?.acceptedUser) {
      if (data?.acceptedUser == user.userId) {
        const finalUser = {
          id: user.userId,
          email: data.email || '',
          firstName: data.email || '',
          lastName: data.email || '',
          lastLogin: Date.now(),
          createdAt: Date.now(),
          updatedAt: Date.now()
        };

        // invite already accepted and matching current user
        setUser({ user: finalUser }, { redirectTo: '/' });
      }
    }

    // user not accepted
    acceptInvite.mutateAsync(uuid).then((r) => {
      analytics.track('members.invite.accept', {
        source: 'email'
      });
      return setWorkspace(r.workspace, { redirectTo: '/' });
    });
  };

  useEffect(() => {
    successFunction();
  }, [isSuccess]);

  if ([400, 404].includes(fetchingError?.response?.status)) {
    // GET INVITE ERROR
    return (
      <AuthenticationLayout>
        <Alert icon={ExclamationCircleIcon}>Invite not found</Alert>
      </AuthenticationLayout>
    );
  }

  if ([500].includes(fetchingError?.response?.status)) {
    // GET INVITE ERROR
    return (
      <AuthenticationLayout>
        <Alert icon={ExclamationCircleIcon}>
          Something went wrong. Please try to refresh the page.
        </Alert>
      </AuthenticationLayout>
    );
  }

  if (acceptInvite.error) {
    // ACCEPTED INVITE ERROR
    const status = acceptInvite.error?.response.data.status;

    return (
      <AuthenticationLayout>
        {status == 'ACCEPTED_BY_ANOTHER_USER' && (
          <Alert icon={ExclamationCircleIcon}>
            The invite was already accepted by someone else
          </Alert>
        )}

        {[500].includes(status) && (
          <Alert icon={ExclamationCircleIcon}>
            Something went wrong. Please try to refresh the page.
          </Alert>
        )}
      </AuthenticationLayout>
    );
  }

  return <AuthLoading />;
}
