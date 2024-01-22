'use client';
import AuthenticationLayout from '../../../../components/auth/AuthenticationLayout';
import { useGetInvite } from '#/src/api/invite';
import { Spinner } from '#/packages/ui';
import React from 'react';
import AuthenticationFlow from '#/src/components/auth/AuthenticationFlow';
import { getInviteUrl } from '#/src/app/invite/[uuid]/getInviteUrl';
import { AuthenticationFlowType } from '#/src/components/auth/AuthenticationFlowType';

interface PageProps {
  params: { uuid: string };
}

function Page(props: PageProps) {
  const uuid = props.params.uuid;
  const { data, isLoading } = useGetInvite(uuid);
  const nextUrl = getInviteUrl(uuid);
  const header = <>Join workspace {data?.workspace.name}</>;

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
      <AuthenticationFlow
        type={AuthenticationFlowType.LOGIN}
        initialValues={{ email: data!.email }}
        nextUrl={nextUrl}
      />
    </AuthenticationLayout>
  );
}

export default Page;
