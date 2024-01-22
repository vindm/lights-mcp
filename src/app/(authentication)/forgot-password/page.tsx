import AuthenticationLayout from '../../../components/auth/AuthenticationLayout';
import AuthenticationFlow from '#/src/components/auth/AuthenticationFlow';
import { AuthenticationFlowType } from '#/src/components/auth/AuthenticationFlowType';

interface PageProps {
  searchParams: { next?: string };
}
export default function Page(props: PageProps) {
  const nextUrl = props.searchParams.next;

  return (
    <AuthenticationLayout header='Forgot password'>
      <AuthenticationFlow
        type={AuthenticationFlowType.RESET_PASSWORD}
        initialValues={{}}
        nextUrl={nextUrl}
      />
    </AuthenticationLayout>
  );
}
