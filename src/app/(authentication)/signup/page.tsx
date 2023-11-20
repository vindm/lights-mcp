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
    <>
      Already a member?{' '}
      <Link
        href='/login'
        className='font-semibold leading-6 text-primary-light-4 hover:text-primary-light-5'
      >
        Sign in here
      </Link>
    </>
  );

  const navigate = useRouter();

  function onSuccess(result: ISignUpResult | undefined) {
    if (result?.userConfirmed) {
        navigate.replace(nextUrl || '/');
    }
  }

  const header = (
    <span className='flex justify-center items-center gap-1'>
      <span>
        Sign up to <span className='text-primary-light-4'>Superads</span>
      </span>
      <div className='text-sm px-2 py-1 inline-block border text-primary-light-6 border-primary-light-6 rounded-xl bg-primary-light-2'>
        beta
      </div>
    </span>
  );

  return (
    <AuthenticationLayout bottomText={bottomText} header={header}>
      <SignupForm onSuccess={onSuccess} />
    </AuthenticationLayout>
  );
}
