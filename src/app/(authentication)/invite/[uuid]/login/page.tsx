'use client';
import { ExclamationCircleIcon } from '@heroicons/react/20/solid';
import React, { use } from 'react';
import AuthenticationFlow from '#/packages/authentication/components/AuthenticationFlow';
import { AuthenticationFlowType } from '#/packages/authentication/components/AuthenticationFlowType';
import AuthenticationLayout from '#/packages/authentication/components/AuthenticationLayout';
import AuthenticationLayoutV2 from '#/packages/authentication/components/AuthenticationLayoutV2';
import { AuthLoading } from '#/packages/authentication/components/AuthLoading';
import { Alert } from '#/packages/ui';
import { useInviteMemberQuery } from '#/packages/workspace-member/queries/useInviteMemberQuery';
import { getInviteUrl } from '#/src/app/(authentication)/invite/[uuid]/getInviteUrl';

interface PageProps {
  params: Promise<{ uuid: string }>;
}

function Page(props: PageProps) {
  const params = use(props.params);
  const uuid = params.uuid;
  const { data, isLoading, isError } = useInviteMemberQuery(uuid);
  const nextUrl = getInviteUrl(uuid);
  const header = `Join workspace ${data?.workspace.name}`;

  if (isLoading) {
    return <AuthLoading />;
  }

  if (isError) {
    return (
      <AuthenticationLayout>
        <Alert icon={ExclamationCircleIcon}>
          Something went wrong. Please try to refresh the page.
        </Alert>
      </AuthenticationLayout>
    );
  }

  return (
    <AuthenticationLayoutV2 header={header} withTerms withIllustrations>
      <AuthenticationFlow
        type={AuthenticationFlowType.LOGIN}
        initialValues={{ email: data!.email }}
        source={'invite'}
        nextUrl={nextUrl}
      />
    </AuthenticationLayoutV2>
  );
}

export default Page;
