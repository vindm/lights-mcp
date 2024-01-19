'use client';
import { useCallback } from 'react';
import AuthenticationLayout from '../../../components/auth/AuthenticationLayout';
import { FieldValues, useForm } from 'react-hook-form';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeftIcon } from '@heroicons/react/20/solid';
import { Alert, Button } from '#/packages/ui';
import { confirmResetPassword, resetPassword } from '@aws-amplify/auth';
import { signIn, SignInOutput } from 'aws-amplify/auth';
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
