'use client';
import React, { useCallback, useEffect, useState } from 'react';
import { FieldValues, useForm } from 'react-hook-form';
import { Alert, Button, TextInput, FormField } from '#/packages/ui';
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
      setError('root.apiError', { ...e, message: e.message });
    }
  }, []);

  useEffect(() => {
    if (resend) {
      resendConfirm();
    }
  }, []);

  return (
    <form className='flex flex-col gap-y-4 mt-4' onSubmit={handleSubmit(onSubmit)}>
      You just received a code on email. If it isn't in your inbox, check your spam folder.
      <FormField label={'Code'} id={'code'} errors={[errors.code && 'Required']}>
        <TextInput
          color={'neutral'}
          id='code'
          placeholder={'Enter code'}
          {...register('code', { required: true })}
          type='text'
        />
        {canResend && (
          <a onClick={resendConfirm} className='text-sm font-medium text-primary-4 cursor-pointer'>
            Resend code
          </a>
        )}
      </FormField>
      {errors.root?.cognitoError && <Alert>{errors?.root?.cognitoError?.message}</Alert>}
      {errors.root?.apiError && <Alert>{errors?.root?.apiError?.message}</Alert>}
      <Button
        size='lg'
        color='secondary'
        type='submit'
        flex={true}
        justify={'center'}
        isLoading={isSubmitting}
        className={'mt-2'}
        wFull
      >
        {isSubmitting ? 'Submitting...' : 'Submit'}
      </Button>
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
