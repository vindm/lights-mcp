'use client';

import { getCurrentUser } from '@aws-amplify/auth';
import { ExclamationCircleIcon } from '@heroicons/react/20/solid';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { Alert } from '#/packages/ui';
import { useAcceptInvite, useGetInvite } from '#/src/api/invite';
import { getInviteUrl } from '#/src/app/invite/[uuid]/getInviteUrl';
import AuthenticationLayout from '#/src/components/auth/AuthenticationLayout';
import { AuthLoading } from '#/src/components/auth/AuthLoading';

interface PageProps {
  params: { uuid: string };
}

export default function Page(props: PageProps) {
  const uuid = props.params.uuid;

  const { data, isSuccess, error: fetchingError } = useGetInvite(uuid);
  const router = useRouter();
  const acceptInvite = useAcceptInvite();
  const analytics = useAnalytics();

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
        // invite already accepted and matching current user
        return router.push('/');
      }
    }

    // user not accepted
    acceptInvite.mutateAsync(uuid).then(() => {
      analytics.track('members.invite.accept', {
        source: 'email'
      });
      router.push('/');
    });
  };

  useEffect(() => {
    successFunction();
  }, [isSuccess]);

  if (fetchingError?.response?.status == 404) {
    // GET INVITE ERROR
    return (
      <AuthenticationLayout>
        <Alert symbol={ExclamationCircleIcon}>Invite not found</Alert>
      </AuthenticationLayout>
    );
  }

  if (acceptInvite.error) {
    // ACCEPTED INVITE ERROR
    const status = acceptInvite.error?.response.data.status;
    return (
      <AuthenticationLayout>
        {status == 'ACCEPTED_BY_ANOTHER_USER' && (
          <Alert symbol={ExclamationCircleIcon}>
            The invite was already accepted by someone else
          </Alert>
        )}
      </AuthenticationLayout>
    );
  }

  return <AuthLoading />;
}
