'use client';
import AuthenticationLayout from '../../../components/auth/AuthenticationLayout';
import { useSearchParams } from 'next/navigation';
import AuthenticationFlow, {
  AuthenticationFlowType
} from '#/src/components/auth/AuthenticationFlow';

export default function Page() {
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get('next') || undefined;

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
