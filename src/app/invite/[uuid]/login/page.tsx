'use client';
import {useRouter} from 'next/navigation';
import AuthenticationLayout from '../../../../components/auth/AuthenticationLayout';
import {CognitoUser} from 'amazon-cognito-identity-js';
import {LoginForm} from '#/src/components/auth/LoginForm';
import {useGetInvite} from '#/src/api/invite';

function Page(props) {
  const uuid = props.params.uuid;
  const { data, isLoading, isSuccess } = useGetInvite(uuid);

  const navigate = useRouter();
  const nextUrl = `/invite/${uuid}`;
  const onSuccess = (user: CognitoUser) => {
    if (user) {
      navigate.replace(nextUrl);
    }
  };

  const header = (
      <>
      Join workspace {data?.workspace.name}
      </>
  );

  if (isLoading) {
    return <AuthenticationLayout>Fetching invite...</AuthenticationLayout>;
  }

  return (
    <AuthenticationLayout header={header}>
      <LoginForm onSuccess={onSuccess} defaultValues={{ email: data!.email }} nextUrl={nextUrl} />
    </AuthenticationLayout>
  );
}

export default Page;
