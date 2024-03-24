'use client';
import React, { ReactNode, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { signIn, SignInOutput, signInWithRedirect, signOut } from 'aws-amplify/auth';
import { Alert, FormField, TextInput } from '#/packages/ui';
import { FacebookButton } from '#/src/components/auth/FacebookButton';
import { GoogleButton } from '#/src/components/auth/GoogleButton';
import { SubmitButton } from '#/src/components/auth/SubmitButton';
import { Separator } from '#/src/components/auth/Separator';
import { NavAnchor } from '#/src/components/NavAnchor';
import { useFlag } from '@unleash/nextjs';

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

  const withGoogleButton = useFlag('superads.auth.google');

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
      } else {
        console.error(e);
        setError('root.apiError', { message: e.message });
      }
    }
  }, []);

  return (
    <>
      <form className='flex flex-col gap-y-4 mt-14' onSubmit={handleSubmit(onSubmit)}>
        <FormField id={'email'}>
          <TextInput
            id='email'
            color={'neutral'}
            {...register('email', { required: true })}
            type='email'
            autoComplete='email'
            placeholder={'Email'}
            required
          />
        </FormField>

        <FormField id={'password'}>
          <TextInput
            color={'neutral'}
            id='password'
            type='password'
            autoComplete={'current-password'}
            placeholder={'Password'}
            {...register('password', {
              required: true,
              minLength: 8
            })}
          />
          <NavAnchor size={'sm'} href='/forgot-password'>
            Forgot password?
          </NavAnchor>
        </FormField>

        {errors?.root?.apiError ? (
          <Alert>{errors?.root?.apiError?.message?.toString()}</Alert>
        ) : null}

        <div className={'mt-1'}>
          <SubmitButton isLoading={isSubmitting}>
            {isSubmitting ? 'Signing in...' : 'Sign in'}
          </SubmitButton>
        </div>
      </form>

      <Separator />

      <div className={'space-y-4'}>
        {withGoogleButton ? (
          <GoogleButton
            onClick={() => {
              signInWithRedirect({
                provider: 'Google',
                customState: JSON.stringify({ nextUrl: props.nextUrl })
              });
            }}
          />
        ) : null}
        <FacebookButton
          onClick={() => {
            signInWithRedirect({
              provider: 'Facebook',
              customState: JSON.stringify({ nextUrl: props.nextUrl })
            });
          }}
        />
      </div>

      {props.bottom}
    </>
  );
}
