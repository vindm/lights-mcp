'use client';
import React, { useCallback, useEffect } from 'react';
import AuthenticationLayout from '../../components/auth/AuthenticationLayout';
import { FieldValues, useForm } from 'react-hook-form';
import { useRouter, useSearchParams } from 'next/navigation';
import useCognitoConfirmUser, {
  useCognitoResendConfirm
} from '../../context/session/hooks/useCognitoConfirmUser';
import { Alert } from '../../../packages/ui/src/components/Alert/Alert';
import Button from '../../../packages/ui/src/components/Button';
import { useTemporaryCredentials } from '#/src/context/session/hooks/useTemporaryCredentials';
import Navigate from '#/src/components/Navigate';

export default function Page() {
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get('next');
  const resend = searchParams.get('resend');

  const temporaryCredentials = useTemporaryCredentials()[0];
  const confirmUser = useCognitoConfirmUser(temporaryCredentials?.email);
  const [canResend, resendConfirm] = useCognitoResendConfirm(temporaryCredentials?.email);
  const navigate = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting }
  } = useForm();

  const onSubmit = useCallback(
    async (data: FieldValues) => {
      try {
        await confirmUser(data.code);
        if (nextUrl) {
          return navigate.replace(nextUrl);
        }
        navigate.replace('/');
      } catch (e: any) {
        if (e.name == 'CodeMismatchException') {
          setError('root.apiError', { ...e, message: e.message });
        } else {
          setError('root.apiError', e);
        }
      }
    },
    [confirmUser]
  );

  useEffect(() => {
    if (resend) {
      resendConfirm();
    }
  }, []);

  if (!temporaryCredentials) {
    // no credentials, as the session was reloaded
    return <Navigate to={`/login?next=${nextUrl}`} />;
  }

  return (
    <AuthenticationLayout header='Confirm your email'>
      <form className='space-y-6' onSubmit={handleSubmit(onSubmit)}>
        You just received a code on email. If it isn't in your inbox, check your spam folder.
        {canResend && (
          <>
            (
            <a onClick={resendConfirm} className='text-primary-4 cursor-pointer'>
              Resend code
            </a>
            )
          </>
        )}
        <div>
          <div className='mt-2'>
            <input
              id='code'
              {...register('code', { required: true })} // register() is a function from the useForm hook
              type='text'
              className='block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-0 bg-neutral-3 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6'
            />
          </div>
          {errors.code && <div className='text-sm mt-1'>Required</div>}
        </div>
        {errors.root?.cognitoError && <Alert>{errors?.root?.cognitoError?.message}</Alert>}
        {errors.root?.apiError && <Alert>{errors?.root?.apiError?.message}</Alert>}
        <div>
          <div>
            <Button
              size='lg'
              color='primary'
              type='submit'
              flex={true}
              justify={'center'}
              isLoading={isSubmitting}
              wFull
            >
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </Button>
          </div>
        </div>
      </form>
    </AuthenticationLayout>
  );
}
