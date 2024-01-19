'use client';
import { FieldValues, useForm } from 'react-hook-form';
import React, { useCallback } from 'react';
import { confirmResetPassword, getCurrentUser, resetPassword } from '@aws-amplify/auth';
import { signIn, SignInOutput } from 'aws-amplify/auth';
import { Alert, Button } from '#/packages/ui';

interface ConfirmPasswordFormProps {
  username: string;
  onNext: (output: SignInOutput) => void;
}

export default function ConfirmResetPasswordAndSignInForm(props: ConfirmPasswordFormProps) {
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
          username: props.username,
          confirmationCode: data.code,
          newPassword: data.password
        });
        const signinRes = await signIn({ username: props.username, password: data.password });
        props.onNext(signinRes);
      } catch (e: any) {
        setError('root.apiError', { message: e.message });
      }
    },
    [props.username]
  );

  return (
    <form className='space-y-6' onSubmit={handleSubmit(onSubmit)}>
      <div>
        <div className='text-sm text-gray-900 mb-2'> Email: {props.username}</div>
        <label htmlFor='code' className='block text-sm font-medium leading-6 text-gray-900'>
          Code (
          <a
            className='text-primary-4 text-sm'
            onClick={() => resetPassword({ username: props.username })}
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
        <Button
          size='lg'
          color='primary'
          type='submit'
          isLoading={isSubmitting}
          wFull
          justify={'center'}
        >
          {isSubmitting ? 'Submitting...' : 'Set new password'}
        </Button>
      </div>
    </form>
  );
}
