'use client';
import React, { ReactNode, useCallback } from 'react';
import { FieldValues, useForm } from 'react-hook-form';
import { signInWithRedirect, signOut, signUp, SignUpOutput } from 'aws-amplify/auth';
import { Alert, Button } from '#/packages/ui';
import FbLoginIcon from '#/src/components/FbLoginIcon';
import Link from 'next/link';

interface SignupFormProps {
  nextUrl?: string;
  defaultValues?: { email: string };
  username?: string;
  setUsername: (v: string) => void;
  bottom?: ReactNode;

  onNext(result: SignUpOutput): void;
}

export function SignupForm(props: SignupFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: { email: props.username, name: '', password: '' }
  });
  const onSubmit = useCallback(async (data: FieldValues) => {
    try {
      const [firstName, ...lastNameParts] = data.name.split(' ');
      const lastName = lastNameParts.join(' ');
      const result = await signUp({
        username: data.email,
        password: data.password,
        options: {
          userAttributes: {
            email: data.email, // optional
            given_name: firstName, // optional - E.164 number convention
            family_name: lastName
          },
          autoSignIn: true
        }
      });
      props.setUsername(data.email);
      props.onNext(result);
    } catch (e: any) {
      if (e.name == 'UserAlreadyAuthenticatedException') {
        await signOut();
        onSubmit(data);
      }
      console.error(e);
      setError('root.apiError', { message: e.message });
    }
  }, []);

  return (
    <div>
      <form className='space-y-2' onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor='email' className='block text-sm font-medium leading-6 text-gray-900'>
            Email
          </label>
          <div className='mt-1'>
            <input
              id='email'
              type='email'
              {...register('email', {
                required: true,
                pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
              })} // register() is a function from the useForm hook
              autoComplete='email'
              className='block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-0 bg-neutral-3 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6'
            />
          </div>
          {errors.email?.type == 'required' && (
            <div className='text-sm mt-1'>Email is required</div>
          )}
          {errors.email?.type == 'pattern' && <div className='text-sm mt-1'>Not an email</div>}
        </div>
        <div>
          <label htmlFor='name' className='block text-sm font-medium leading-6 text-gray-900'>
            Name
          </label>
          <div className='mt-1'>
            <input
              id='name'
              {...register('name', {
                required: true,
                pattern: /^[^\s]+(\s[^\s]+){1,}$/
              })} // register() is a function from the useForm hook
              type='text'
              autoComplete='name'
              className='block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-0 bg-neutral-3 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6'
            />
          </div>
          {errors.name && <div className='text-sm mt-1'>Require first and last name</div>}
        </div>
        <div>
          <label htmlFor='password' className='block text-sm font-medium leading-6 text-gray-900'>
            Password
          </label>
          <div className='mt-1'>
            <input
              id='password'
              type='password'
              {...register('password', {
                required: true,
                minLength: 8
              })} // register() is a function from the useForm hook
              className='block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-0 bg-neutral-3 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6'
            />
          </div>
          {errors.password?.type == 'required' && (
            <div className='text-sm mt-1'>Password is required</div>
          )}
          {errors.password?.type == 'minLength' && (
            <div className='text-sm mt-1'>Min length is 8</div>
          )}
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
            justify='center'
            flex={true}
          >
            {isSubmitting ? 'Creating...' : 'Create account'}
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
          gap={2}
          wFull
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
    </div>
  );
}
