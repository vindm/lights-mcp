'use client';

import AuthenticationLayout from '#/src/components/auth/AuthenticationLayout';
import React, { useCallback, useEffect, useState } from 'react';
import { useAcceptInvite, useGetInvite } from '#/src/api/invite';
import { useRouter } from 'next/navigation';
import Loader from "#/src/components/Loader";
import { Auth } from "aws-amplify";
import { Alert } from "#/src/components/Alert";
import { ExclamationCircleIcon } from "@heroicons/react/20/solid";

export default function Page(props) {
  const uuid = props.params.uuid;

  const {data, isSuccess} = useGetInvite(uuid);
  const [error, setError] = useState<string>()
  const router = useRouter();
  const acceptInvite = useAcceptInvite();
  const successFunction = useCallback(async () => {
    if (isSuccess) {
      // check if user is logged in
      try {
        const user = await Auth.currentUserInfo()
        if (data?.acceptedUser) {
          if (data?.acceptedUser == user.attributes.sub) {
            // invite already accepted and matching current user
            router.push('/');
          } else {
            // not matching! give error response
            setError("ACCEPTED_BY_OTHER_USER")
          }
        } else {
          // user not accepted
          acceptInvite.mutateAsync(uuid).then(() => {
            router.push('/');
          });
        }
      } catch (e) {
        // user not logged in,
        if (data.existingUser) {
          router.replace(`/invite/${uuid}/login`);
        } else {
          router.replace(`/invite/${uuid}/signup`);
        }
      }
    }

  }, [isSuccess])
  useEffect(() => {
    successFunction()
  }, [isSuccess]);
  if (error) {
    return <AuthenticationLayout>
      {error == "ACCEPTED_BY_OTHER_USER" &&
        <Alert symbol={ExclamationCircleIcon}>
          The invite is already accepted by someone else
        </Alert>}
    </AuthenticationLayout>;
  }


  return <AuthenticationLayout>
    <div className="flex items-center justify-center h-48">
      <Loader/>
    </div>
  </AuthenticationLayout>;
}
