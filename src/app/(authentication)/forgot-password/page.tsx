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

interface ConfirmPasswordFormProps {
  email: string;
  onSubmit: (output: SignInOutput) => void;
}

function ConfirmPasswordForm(props: ConfirmPasswordFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting }
  } = useForm();

  const onSubmit = useCallback(
    async (data: FieldValues) => {
      try {
        await confirmResetPassword({
          username: props.email,
          confirmationCode: data.code,
          newPassword: data.password
        });
        const signinRes = await signIn({ username: props.email, password: data.password });
        props.onSubmit(signinRes);
      } catch (e: any) {
        setError('root.apiError', { message: e.message });
      }
    },
    [props.email]
  );

  return (
    <form className='space-y-6' onSubmit={handleSubmit(onSubmit)}>
      <Link href='/login' className='flex items-center text-indigo-600 text-sm'>
        <ArrowLeftIcon className='h-4 w-4 text-indigo-600' aria-hidden='true' /> Back to login
      </Link>
      <div>
        <div className='text-sm text-gray-900 mb-2'> Email: {props.email}</div>
        <label htmlFor='code' className='block text-sm font-medium leading-6 text-gray-900'>
          Code (
          <a
            className='text-primary-4 text-sm'
            onClick={() => resetPassword({ username: props.email })}
          >
            Request new code
          </a>
          )
        </label>
        <div className='mt-2'>
          <input
            id='code'
            {...register('code', { required: true })} // register() is a function from the useForm hook
            type='text'
            className='block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6'
          />
        </div>
      </div>
      <div>
        <label htmlFor='password' className='block text-sm font-medium leading-6 text-gray-900'>
          New password
        </label>
        <div className='mt-2'>
          <input
            id='password'
            {...register('password', { required: true })} // register() is a function from the useForm hook
            type='password'
            className='block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6'
          />
        </div>
      </div>
      {errors.root?.apiError && <Alert>{errors?.root?.apiError?.message?.toString()}</Alert>}

      <div>
        <Button size='md' color='primary' type='submit' isLoading={isSubmitting} wFull>
          {isSubmitting ? 'Resetting...' : 'Reset password'}
        </Button>
      </div>
    </form>
  );
}
