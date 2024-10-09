'use client';
import React from 'react';
import AuthenticationFlow from '#/packages/authentication/components/AuthenticationFlow';
import { AuthenticationFlowType } from '#/packages/authentication/components/AuthenticationFlowType';
import AuthenticationLayout from '#/packages/authentication/components/AuthenticationLayout';
import { AuthLoading } from '#/packages/authentication/components/AuthLoading';
import { useInviteMemberQuery } from '#/packages/workspace-member/queries/useInviteMemberQuery';
import { getInviteUrl } from '#/src/app/invite/[uuid]/getInviteUrl';

interface PageProps {
  params: { uuid: string };
}

function Page(props: PageProps) {
  const uuid = props.params.uuid;
  const { data, isLoading } = useInviteMemberQuery(uuid);
  const nextUrl = getInviteUrl(uuid);
  const header = <>Join workspace {data?.workspace.name}</>;

  if (isLoading) {
    return <AuthLoading />;
  }

  return (
    <AuthenticationLayout header={header}>
      <AuthenticationFlow
        type={AuthenticationFlowType.LOGIN}
        initialValues={{ email: data!.email }}
        source={'invite'}
        nextUrl={nextUrl}
      />
    </AuthenticationLayout>
  );
}

export default Page;
