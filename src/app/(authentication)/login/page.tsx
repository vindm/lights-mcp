'use client';
import Link from 'next/link';
import {useRouter, useSearchParams} from 'next/navigation';
import AuthenticationLayout from '../../../components/auth/AuthenticationLayout';
import {CognitoUser} from 'amazon-cognito-identity-js';
import {LoginForm} from '#/src/components/auth/LoginForm';

function Page() {
    const searchParams = useSearchParams();
    const nextUrl = searchParams.get('next');
  const navigate = useRouter();
  const onSuccess = (user: CognitoUser) => {
    if (user) {
        navigate.replace(nextUrl || '/');
    }
  };

  const bottomText = (
    <>
      Not a member?{' '}
      <Link
        href='/signup'
        className='font-semibold leading-6 text-primary-light-4 hover:text-primary-light-5'
      >
        Start a free account here
      </Link>
    </>
  );

  const header = (
    <span className='flex justify-center items-center gap-1'>
      <span>
        Log in to <span className='text-primary-light-4'>Superads</span>
      </span>
      <div className='text-sm px-2 py-1 inline-block border text-primary-light-6 border-primary-light-6 rounded-xl bg-primary-light-2'>
        beta
      </div>
    </span>
  );

  return (
    <AuthenticationLayout bottomText={bottomText} header={header}>
      <LoginForm onSuccess={onSuccess} />
    </AuthenticationLayout>
  );
}

export default Page;
