'use client';
import AuthenticationLayout from '../../../components/auth/AuthenticationLayout';
import Link from 'next/link';
import {useRouter, useSearchParams} from 'next/navigation';
import {ISignUpResult} from 'amazon-cognito-identity-js';
import {SignupForm} from '#/src/components/auth/SignupForm';

export default function Page() {
    const searchParams = useSearchParams();
    const nextUrl = searchParams.get('next');
  const bottomText = (
      <div className="text-center mt-6">
          <b>Already a member?{' '}</b>
      <Link
        href='/login'
        className='font-semibold leading-6 text-primary-4 hover:text-primary-5'
      >
        Sign in here
      </Link>
      </div>
  );

  const navigate = useRouter();

  function onSuccess(result: ISignUpResult | undefined) {
    if (result?.userConfirmed) {
        navigate.replace(nextUrl || '/');
    }
  }


  return (
      <AuthenticationLayout header="Sign up">
      <SignupForm onSuccess={onSuccess} />
          {bottomText}
    </AuthenticationLayout>
  );
}
