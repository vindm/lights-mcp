'use client';

import { SignInOutput, signIn, signInWithRedirect, signOut } from 'aws-amplify/auth';
import React, { ReactNode, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { AuthProvider, useAnalytics } from '#/packages/analytics';
import { FacebookButton } from '#/packages/authentication/components/FacebookButton';
import { GoogleButton } from '#/packages/authentication/components/GoogleButton';
import { Separator } from '#/packages/authentication/components/Separator';
import { SubmitButton } from '#/packages/authentication/components/SubmitButton';
import { Alert, FormField, TextInput } from '#/packages/ui';
import { NavAnchor } from '#/src/components/NavAnchor';

interface LoginFormProps {
  username?: string;
  setUsername: (v: string) => void;
  nextUrl?: string;
  source?: string;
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

  const { track } = useAnalytics();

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
      <form
        data-source={props.source}
        className='flex flex-col gap-y-4 mt-12'
        onSubmit={handleSubmit(onSubmit)}
      >
        <FormField id={'email'}>
          <TextInput
            id='email'
            type='email'
            color={'default'}
            {...register('email', { required: true })}
            autoComplete='email'
            placeholder={'Email'}
            required
          />
        </FormField>

        <FormField id={'password'}>
          <TextInput
            id='password'
            type='password'
            color={'default'}
            autoComplete={'current-password'}
            placeholder={'Password'}
            {...register('password', {
              required: true,
              minLength: 8
            })}
          />
          <NavAnchor size={'xs'} href='/forgot-password'>
            Forgot password?
          </NavAnchor>
        </FormField>

        {errors?.root?.apiError ? (
          <Alert>{errors?.root?.apiError?.message?.toString()}</Alert>
        ) : null}

        <div className={'mt-1'}>
          <SubmitButton isLoading={isSubmitting} id={'signin-btn'}>
            {isSubmitting ? 'Signing in...' : 'Sign in'}
          </SubmitButton>
        </div>
      </form>

      <Separator />

      <div className={'space-y-4'}>
        <GoogleButton
          onClick={() => {
            track('auth.login.provider', {
              provider: AuthProvider.GOOGLE
            });
            signInWithRedirect({
              provider: 'Google',
              customState: JSON.stringify({
                nextUrl: props.nextUrl,
                source: props.source,
                provider: AuthProvider.GOOGLE
              })
            });
          }}
        />
        <FacebookButton
          onClick={() => {
            track('auth.login.provider', {
              provider: AuthProvider.FACEBOOK
            });
            signInWithRedirect({
              provider: 'Facebook',
              customState: JSON.stringify({
                nextUrl: props.nextUrl,
                source: props.source,
                provider: AuthProvider.FACEBOOK
              })
            });
          }}
        />
      </div>

      {props.bottom}
    </>
  );
}
