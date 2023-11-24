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

    </>
  );

  const header = (
      <span>
        Log in
      </span>
  );

  return (
    <AuthenticationLayout bottomText={bottomText} header={header}>
      <LoginForm onSuccess={onSuccess} />
        <div className="text-center mt-6">
            <b>Not a member?</b>{' '}
            <Link
                href='/signup'
                className='font-semibold leading-6 text-primary-4 hover:text-primary-5'
            >
                Start a free account here
            </Link>
        </div>
    </AuthenticationLayout>
  );
}

export default Page;
