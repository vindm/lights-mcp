'use client';
import {ISignUpResult} from 'amazon-cognito-identity-js';
import AuthenticationLayout from '../../../../components/auth/AuthenticationLayout';
import {useRouter} from 'next/navigation';
import {SignupForm} from '#/src/components/auth/SignupForm';
import {useGetInvite} from '#/src/api/invite';

export default function Page(props) {
  const uuid = props.params.uuid;
  const { data, isLoading, isSuccess } = useGetInvite(uuid);

  const navigate = useRouter();
  const nextUrl = `/invite/${uuid}`;

  const header = (
      <>
      Join workspace {data?.workspace.name}
      </>
  );

  function onSuccess(result: ISignUpResult | undefined) {
    if (result?.userConfirmed) {
      navigate.replace(nextUrl);
    }
  }

  if (isLoading) {
    return <AuthenticationLayout>Fetching invite...</AuthenticationLayout>;
  }

  return (
    <AuthenticationLayout header={header}>
      <SignupForm onSuccess={onSuccess} defaultValues={{ email: data!.email }} nextUrl={nextUrl} />
    </AuthenticationLayout>
  );
}
