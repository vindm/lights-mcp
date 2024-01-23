'use client';
import React, { useCallback, useState } from 'react';
import { FieldValues, useForm } from 'react-hook-form';
import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/20/solid';
import { Alert, Button } from '#/packages/ui';
import { resetPassword } from '@aws-amplify/auth';
import { ResetPasswordOutput, signOut } from 'aws-amplify/auth';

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
    <form className='space-y-6' onSubmit={handleSubmit(onSubmit)}>
      <Link href='/login' className='flex items-center text-primary-4 text-sm'>
        <ArrowLeftIcon className='h-4 w-4 text-primary-4 hover:text-primary-5' aria-hidden='true' />{' '}
        Back to login
      </Link>
      <div>
        <label htmlFor='email' className='block text-sm font-medium leading-6 text-gray-900'>
          Email address
        </label>
        <div className='mt-2'>
          <input
            id='email'
            {...register('email', { required: true })} // register() is a function from the useForm hook
            type='email'
            autoComplete='email'
            required
            className='block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6'
          />
        </div>
      </div>
      {errors.root?.apiError && <Alert>{errors?.root?.apiError?.message?.toString()}</Alert>}
      <div>
        <Button
          size='lg'
          color='primary'
          type='submit'
          isLoading={isSubmitting}
          wFull
          justify={'center'}
        >
          {isSubmitting ? 'Submitting...' : 'Forgot password'}
        </Button>
      </div>
    </form>
  );
}
