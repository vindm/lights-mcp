import AuthenticationLayout from '../../../components/auth/AuthenticationLayout';
import Link from 'next/link';
import AuthenticationFlow from '#/src/components/auth/AuthenticationFlow';
import { AuthenticationFlowType } from '#/src/components/auth/AuthenticationFlowType';

interface PageProps {
  searchParams: { next?: string };
}
export default function Page(props: PageProps) {
  const nextUrl = props.searchParams.next;

  return (
    <AuthenticationLayout header='Sign up'>
      <AuthenticationFlow
        type={AuthenticationFlowType.SIGNUP}
        initialValues={{}}
        nextUrl={nextUrl}
        signupBottom={
          <div className='text-center mt-10'>
            <span className={'font-semibold'}>Already a member? </span>
            <Link
              href='/login'
              className='font-semibold leading-6 text-primary-4 hover:text-primary-5'
            >
              Sign in here
            </Link>
          </div>
        }
      />
    </AuthenticationLayout>
  );
}
