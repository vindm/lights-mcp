'use client';

import AuthenticationLayout from '#/src/components/auth/AuthenticationLayout';
import React, { useCallback, useEffect, useState } from 'react';
import { useAcceptInvite, useGetInvite } from '#/src/api/invite';
import { useRouter } from 'next/navigation';
import Spinner from '#/packages/ui/src/components/Spinner/Spinner';
import { Auth } from 'aws-amplify';
import { Alert } from '#/packages/ui/src/components/Alert/Alert';
import { ExclamationCircleIcon } from '@heroicons/react/20/solid';

export default function Page(props) {
  const uuid = props.params.uuid;

  const { data, isSuccess, isError, error: fetchingError } = useGetInvite(uuid);
  const [error, setError] = useState<string>();
  const router = useRouter();
  const acceptInvite = useAcceptInvite();
  const successFunction = useCallback(async () => {
    if (isSuccess) {
      // check if user is logged in
      const user = await Auth.currentUserInfo();
      if (!user) {
        // user not logged in,
        if (data.existingUser) {
          return router.replace(`/invite/${uuid}/login`);
        } else {
          return router.replace(`/invite/${uuid}/signup`);
        }
      }
      if (data?.acceptedUser) {
        if (data?.acceptedUser == user.attributes.sub) {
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
    const status = acceptInvite.error.response.data.status;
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
