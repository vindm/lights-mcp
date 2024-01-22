'use client';

import AuthenticationLayout from '#/src/components/auth/AuthenticationLayout';
import React, { useCallback, useEffect } from 'react';
import { useAcceptInvite, useGetInvite } from '#/src/api/invite';
import { useRouter } from 'next/navigation';
import { Alert, Spinner } from '#/packages/ui';
import { ExclamationCircleIcon } from '@heroicons/react/20/solid';
import { fetchAuthSession } from 'aws-amplify/auth';
import { getInviteUrl } from '#/src/app/invite/[uuid]/getInviteUrl';

interface PageProps {
  params: { uuid: string };
}

export default function Page(props: PageProps) {
  const uuid = props.params.uuid;

  const { data, isSuccess, error: fetchingError } = useGetInvite(uuid);
  const router = useRouter();
  const acceptInvite = useAcceptInvite();
  const successFunction = useCallback(async () => {
    if (isSuccess) {
      // check if user is logged in
      const user = await fetchAuthSession();
      if (!user) {
        // user not logged in,
        if (data.existingUser) {
          return router.replace(`${getInviteUrl(uuid)}/login`);
        } else {
          return router.replace(`/${getInviteUrl(uuid)}/signup`);
        }
      }
      if (data?.acceptedUser) {
        if (data?.acceptedUser == user.userSub) {
          // invite already accepted and matching current user
          return router.push('/');
        }
      }
      // user not accepted
      acceptInvite.mutateAsync(uuid).then(() => {
        router.push('/');
      });
    }
  }, [isSuccess]);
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

  return (
    <AuthenticationLayout>
      <div className='flex items-center justify-center h-48'>
        <Spinner />
      </div>
    </AuthenticationLayout>
  );
}
