import AuthenticationFlow from '#/packages/authentication/components/AuthenticationFlow';
import { AuthenticationFlowType } from '#/packages/authentication/components/AuthenticationFlowType';
import AuthenticationLayout from '../../../../packages/authentication/components/AuthenticationLayout';

interface PageProps {
  searchParams: { next?: string; utm_from?: string };
}
export default function Page(props: PageProps) {
  const nextUrl = props.searchParams.next;

  return (
    <AuthenticationLayout
      header='Reset password'
      from={props.searchParams.utm_from}
      withIllustrations
    >
      <AuthenticationFlow
        type={AuthenticationFlowType.RESET_PASSWORD}
        initialValues={{}}
        nextUrl={nextUrl}
      />
    </AuthenticationLayout>
  );
}
