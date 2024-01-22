import AuthenticationLayout from '../../../components/auth/AuthenticationLayout';
import { useSearchParams } from 'next/navigation';
import AuthenticationFlow, {
  AuthenticationFlowType
} from '#/src/components/auth/AuthenticationFlow';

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
