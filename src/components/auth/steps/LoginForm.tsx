'use client';
import React, { ReactNode, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { signIn, SignInOutput, signInWithRedirect, signOut } from 'aws-amplify/auth';
import Link from 'next/link';
import { Alert, Button, TextInput, FormField } from '#/packages/ui';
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
      <form className='flex flex-col gap-y-4 mt-6' onSubmit={handleSubmit(onSubmit)}>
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

        <FormField label={'Password'} id={'password'}>
          <TextInput
            color={'neutral'}
            id='password'
            type='password'
            placeholder={'Enter password'}
            {...register('password', {
              required: true,
              minLength: 8
            })}
          />
          <Link
            href='/forgot-password'
            className='text-sm font-medium text-primary-4 cursor-pointer'
          >
            Forgot password?
          </Link>
        </FormField>

        {errors?.root?.apiError ? (
          <Alert>{errors?.root?.apiError?.message?.toString()}</Alert>
        ) : null}

        <Button
          size='lg'
          color='secondary'
          type='submit'
          isLoading={isSubmitting}
          wFull
          justify={'center'}
          className={'mt-2'}
        >
          {isSubmitting ? 'Signing in...' : 'Sign in'}
        </Button>
      </form>

      <div className='relative my-4'>
        <div className='absolute inset-0 flex items-center' aria-hidden='true'>
          <div className='w-full border-t border-gray-200' />
        </div>
        <div className='opacity-0'>-</div>
      </div>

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
    </>
  );
}
