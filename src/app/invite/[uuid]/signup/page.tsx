'use client';
import React from 'react';
import { useGetInvite } from '#/src/api/invite';
import { AuthSource } from '#/src/app/analytics';
import { getInviteUrl } from '#/src/app/invite/[uuid]/getInviteUrl';
import AuthenticationFlow from '#/src/components/auth/AuthenticationFlow';
import { AuthenticationFlowType } from '#/src/components/auth/AuthenticationFlowType';
import { AuthLoading } from '#/src/components/auth/AuthLoading';
import AuthenticationLayout from '../../../../components/auth/AuthenticationLayout';

interface PageProps {
  params: { uuid: string };
}
export default function Page(props: PageProps) {
  const uuid = props.params.uuid;
  const { data, isLoading } = useGetInvite(uuid);

  const nextUrl = getInviteUrl(uuid);

  const header = <>Join workspace {data?.workspace.name}</>;

  if (isLoading) {
    return <AuthLoading />;
  }

  return (
    <AuthenticationLayout header={header}>
      <AuthenticationFlow
        type={AuthenticationFlowType.SIGNUP}
        initialValues={{ email: data!.email }}
        source={'invite'}
        nextUrl={nextUrl}
      />
    </AuthenticationLayout>
  );
}
