'use client';
import React, { useCallback } from 'react';
import { FieldValues, useForm } from 'react-hook-form';
import { resetPassword } from '@aws-amplify/auth';
import { ResetPasswordOutput, signOut } from 'aws-amplify/auth';
import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/20/solid';
import { Alert, Button, TextInput, FormField } from '#/packages/ui';

interface ForgotPasswordFormProps {
  username?: string;
  setUsername: (v: string) => void;
  onNext: (output: ResetPasswordOutput) => void;
}

export default function ResetPasswordForm(props: ForgotPasswordFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting }
  } = useForm();

  const onSubmit = useCallback(async (data: FieldValues) => {
    try {
      const res = await resetPassword({ username: data.email });
      props.setUsername(data.email);
      props.onNext(res);
    } catch (e: any) {
      if (e.name == 'UserAlreadyAuthenticatedException') {
        await signOut();
        onSubmit(data);
      }
      setError('root.apiError', { message: e.message });
    }
  }, []);

  return (
    <form className='space-y-6 mt-4' onSubmit={handleSubmit(onSubmit)}>
      <Link href='/login' className='flex items-center text-primary-4 text-sm font-medium'>
        <ArrowLeftIcon className='h-4 w-4 text-primary-4 hover:text-primary-5' aria-hidden='true' />{' '}
        Back to login
      </Link>
      <FormField label={'Email address'} id={'email'}>
        <TextInput
          id='email'
          color={'neutral'}
          {...register('email', { required: true })}
          type='email'
          autoComplete='email'
          placeholder={'Enter email'}
          required
        />
      </FormField>
      {errors.root?.apiError && <Alert>{errors?.root?.apiError?.message?.toString()}</Alert>}
      <div>
        <Button
          size='lg'
          color='secondary'
          type='submit'
          isLoading={isSubmitting}
          wFull
          justify={'center'}
        >
          {isSubmitting ? 'Submitting...' : 'Reset password'}
        </Button>
      </div>
    </form>
  );
}
