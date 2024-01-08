'use client';
import { ISignUpResult } from 'amazon-cognito-identity-js';
import AuthenticationLayout from '../../../../components/auth/AuthenticationLayout';
import { useRouter } from 'next/navigation';
import { SignupForm } from '#/src/components/auth/SignupForm';
import { useGetInvite } from '#/src/api/invite';
import Spinner from '#/packages/ui/src/components/Spinner/Spinner';
import React from 'react';

export default function Page(props) {
  const uuid = props.params.uuid;
  const { data, isLoading, isSuccess } = useGetInvite(uuid);

  const navigate = useRouter();
  const nextUrl = `/invite/${uuid}`;

  const header = <>Join workspace {data?.workspace.name}</>;

  function onSuccess(result: ISignUpResult | undefined) {
    if (result?.userConfirmed) {
      navigate.replace(nextUrl);
    }
  }

  if (isLoading) {
    return (
      <AuthenticationLayout>
        <div className='flex items-center justify-center h-48'>
          <Spinner />
        </div>
      </AuthenticationLayout>
    );
  }

  return (
    <AuthenticationLayout header={header}>
      <SignupForm onSuccess={onSuccess} defaultValues={{ email: data!.email }} nextUrl={nextUrl} />
    </AuthenticationLayout>
  );
}
