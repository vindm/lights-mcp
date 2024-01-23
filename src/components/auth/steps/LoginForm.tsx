'use client';
import React, { ReactNode, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { signIn, signInWithRedirect, SignInOutput, signOut } from 'aws-amplify/auth';
import Link from 'next/link';
import { Alert, Button, TextInput } from '#/packages/ui';
import FbLoginIcon from '#/src/components/FbLoginIcon';

interface LoginFormProps {
  username?: string;
  setUsername: (v: string) => void;
  nextUrl?: string;
  bottom?: ReactNode;

  onNext(output: SignInOutput): void;
}

export function LoginForm(props: LoginFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting }
  } = useForm({ defaultValues: { email: props.username } });
  const onSubmit = useCallback(async (data: any) => {
    try {
      const output = await signIn({
        username: data.email,
        password: data.password
      });
      props.setUsername(data.email);
      props.onNext(output);
    } catch (e: any) {
      if (e.name == 'UserAlreadyAuthenticatedException') {
        await signOut();
        onSubmit(data);
      }
      setError('root.apiError', { message: e.message });
    }
  }, []);

  return (
    <>
      <form className='space-y-2' onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor='email' className='block text-sm font-medium leading-6 text-gray-900'>
            Email address
          </label>
          <div className='mt-2'>
            <TextInput
              id='email'
              color={'neutral'}
              {...register('email', { required: true })} // register() is a function from the useForm hook
              type='email'
              autoComplete='email'
              placeholder={'Enter email'}
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor='password' className='block text-sm font-medium leading-6 text-gray-900'>
            Password
          </label>
          <div className='mt-2'>
            <TextInput
              color={'neutral'}
              id='password'
              type='password'
              placeholder={'Enter password'}
              {...register('password', {
                required: true,
                minLength: 8
              })} // register() is a function from the useForm hook
            />
          </div>
        </div>

        <div className='flex items-center justify-between'>
          <div className='text-sm leading-6'>
            <Link
              href='/forgot-password'
              className='font-semibold text-primary-4 hover:text-primary-5'
            >
              Forgot password?
            </Link>
          </div>
        </div>
        {errors?.root?.apiError ? (
          <Alert>{errors?.root?.apiError?.message?.toString()}</Alert>
        ) : (
          <div className='h-1 w-1'></div>
        )}

        <div>
          <Button
            size='lg'
            color='secondary'
            type='submit'
            isLoading={isSubmitting}
            wFull
            justify={'center'}
          >
            {isSubmitting ? 'Signing in...' : 'Sign in'}
          </Button>
        </div>
      </form>
      <div className='relative mt-6 mb-6'>
        <div className='absolute inset-0 flex items-center' aria-hidden='true'>
          <div className='w-full border-t border-gray-200' />
        </div>
        <div className='opacity-0'>-</div>
      </div>
      <div className=''>
        <Button
          className='bg-[#1877F2] flex justify-center'
          size='lg'
          wFull
          justify={'center'}
          onClick={() => {
            signInWithRedirect({
              provider: 'Facebook',
              customState: JSON.stringify({ nextUrl: props.nextUrl })
            });
          }}
          icon={FbLoginIcon}
        >
          <span className='text-sm font-semibold leading-6 text-white'>Continue with Facebook</span>
        </Button>
        {props.bottom}
      </div>
    </>
  );
}
