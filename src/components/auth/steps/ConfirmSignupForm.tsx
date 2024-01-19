'use client';
import React, { useCallback, useEffect, useState } from 'react';
import { FieldValues, useForm } from 'react-hook-form';
import { Alert, Button } from '#/packages/ui';
import { confirmSignUp, resendSignUpCode } from '@aws-amplify/auth';
import { SignUpOutput } from 'aws-amplify/auth';

interface ConfirmSignupFormProps {
  username: string;
  shouldResend: boolean;

  onNext(res: SignUpOutput): void;
}

export default function ConfirmSignupForm(props: ConfirmSignupFormProps) {
  const resend = props.shouldResend;
  const [canResend, resendConfirm] = useResendConfirmSignup(props.username);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting }
  } = useForm();

  const onSubmit = useCallback(async (data: FieldValues) => {
    try {
      const res = await confirmSignUp({ username: props.username, confirmationCode: data.code });
      props.onNext(res);
    } catch (e: any) {
      if (e.name == 'CodeMismatchException') {
        setError('root.apiError', { ...e, message: e.message });
      } else {
        setError('root.apiError', e);
      }
    }
  }, []);

  useEffect(() => {
    if (resend) {
      resendConfirm();
    }
  }, []);

  return (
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
  );
}

function useResendConfirmSignup(email: string): [boolean, () => Promise<void>] {
  const [canSend, setCanSend] = useState(true);
  return [
    canSend,
    useCallback(
      () =>
        resendSignUpCode({ username: email }).then((res) => {
          setCanSend(false);
          setTimeout(() => {
            setCanSend(true);
          }, 10000);
        }),
      []
    )
  ];
}
