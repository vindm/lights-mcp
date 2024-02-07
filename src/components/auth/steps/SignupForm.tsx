'use client';
import React, { ReactNode, useCallback } from 'react';
import { FieldValues, useForm } from 'react-hook-form';
import { signInWithRedirect, signOut, signUp, SignUpOutput } from 'aws-amplify/auth';
import { Alert, Button, TextInput, FormField } from '#/packages/ui';
import FbLoginIcon from '#/src/components/FbLoginIcon';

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
      <form className='flex flex-col gap-y-4 mt-4' onSubmit={handleSubmit(onSubmit)}>
        <FormField
          id={'email'}
          label={'Email address'}
          errors={[
            errors.email?.type === 'required' && 'Email is required',
            errors.email?.type === 'pattern' && 'Not an email'
          ]}
        >
          <TextInput
            id='email'
            type='email'
            color={'neutral'}
            placeholder={'Enter email'}
            {...register('email', {
              required: true,
              pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
            })}
            autoComplete='email'
          />
        </FormField>

        <FormField
          label={'Name'}
          id={'name'}
          errors={[errors.name && 'Require first and last name']}
        >
          <TextInput
            color={'neutral'}
            id='name'
            placeholder={'Enter first and last name'}
            {...register('name', {
              required: true,
              pattern: /^[^\s]+(\s[^\s]+){1,}$/
            })}
            type='text'
            autoComplete='name'
          />
        </FormField>

        <FormField
          label={'Password'}
          id={'password'}
          errors={[
            errors.password?.type === 'required' && 'Password is required',
            errors.password?.type === 'minLength' && 'Min length is 8'
          ]}
        >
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
          justify='center'
          flex={true}
          className={'mt-4'}
        >
          {isSubmitting ? 'Creating...' : 'Create account'}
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
  );
}
