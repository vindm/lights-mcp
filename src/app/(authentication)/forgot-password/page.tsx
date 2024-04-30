import AuthenticationFlow from '#/src/components/auth/AuthenticationFlow';
import { AuthenticationFlowType } from '#/src/components/auth/AuthenticationFlowType';
import AuthenticationLayout from '../../../components/auth/AuthenticationLayout';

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
