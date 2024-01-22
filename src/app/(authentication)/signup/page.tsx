import AuthenticationLayout from '../../../components/auth/AuthenticationLayout';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import AuthenticationFlow, {
  AuthenticationFlowType
} from '#/src/components/auth/AuthenticationFlow';

interface PageProps {
  searchParams: { next?: string };
}
export default function Page(props: PageProps) {
  const nextUrl = props.searchParams.next;
  const bottomText = (
    <div className='text-center mt-6'>
      <b>Already a member? </b>
      <Link href='/login' className='font-semibold leading-6 text-primary-4 hover:text-primary-5'>
        Sign in here
      </Link>
    </div>
  );

  return (
    <AuthenticationLayout header='Sign up'>
      <AuthenticationFlow
        type={AuthenticationFlowType.SIGNUP}
        initialValues={{}}
        nextUrl={nextUrl}
        signupBottom={bottomText}
      />
    </AuthenticationLayout>
  );
}
