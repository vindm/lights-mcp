import {useSetCognitoUser} from '#/src/context/session/hooks/useSetCognitoUser';
import {useSetCognitoSession} from '#/src/context/session/hooks/useSetCognitoSession';
import Button from '#/src/components/Button';
import {Alert} from '#/src/components/Alert';
import {CognitoUser} from 'amazon-cognito-identity-js';
import {useForm} from 'react-hook-form';
import React, {useCallback} from 'react';
import {Auth} from 'aws-amplify';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useTemporaryCredentials} from "#/src/context/session/hooks/useTemporaryCredentials";
import FbLoginIcon from "#/src/components/FbLoginIcon";
import backendHttpClient from "#/src/api/backendHttpClient";

interface LoginFormProps {
    nextUrl?: string;
    defaultValues?: { email: string };

    onSuccess(cognitoUser: CognitoUser): void;
}

export function LoginForm(props: LoginFormProps) {
    const setCognitoUser = useSetCognitoUser();
    const setSession = useSetCognitoSession();
    const navigate = useRouter();
    const {
        register,
        handleSubmit,
        setError,
        formState: {errors, isSubmitting}
    } = useForm({defaultValues: props.defaultValues});
    const setTemporaryCredentials = useTemporaryCredentials()[1]
    const onSubmit = useCallback(async (data: any) => {
        try {
            const user = await Auth.signIn({
                username: data.email,
                password: data.password
            });
            setCognitoUser(user);
            setSession(await Auth.currentSession());
            await backendHttpClient.get("/user/me")
        } catch (e: any) {
            if (e.code == 'UserNotConfirmedException') {
                // redirect to confirm
                setTemporaryCredentials({email: data.email, password: data.password})
                navigate.push(
                    `/confirm?next=${encodeURIComponent(props.nextUrl) || '/'}&resend=1`
                );
            } else {
                setError('root.apiError', {message: e.message});
            }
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
                        <input
                            id='email'
                            {...register('email', {required: true})} // register() is a function from the useForm hook
                            type='email'
                            autoComplete='email'
                            required
                            className='block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-0 bg-neutral-3 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6'
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor='password' className='block text-sm font-medium leading-6 text-gray-900'>
                        Password
                    </label>
                    <div className='mt-2'>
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
                {errors?.root?.apiError ? <Alert>{errors?.root?.apiError?.message?.toString()}</Alert> :
                    <div className="h-1 w-1"></div>}

                <div>
                    <Button size='lg' color='primary' type='submit' isLoading={isSubmitting} wFull>
                        {isSubmitting ? 'Signing in...' : 'Sign in'}
                    </Button>
                </div>
            </form>
            <div className='relative mt-6 mb-6'>
                <div className='absolute inset-0 flex items-center' aria-hidden='true'>
                    <div className='w-full border-t border-gray-200'/>
                </div>
                <div className="opacity-0">-</div>
            </div>
            <div className=''>
                <Button
                    className="bg-[#1877F2] flex justify-center"
                    size="lg"
                    gap={2}
                    wFull
                    onClick={() => {
                        Auth.federatedSignIn({
                            provider: 'Facebook',
                            customState: JSON.stringify({nextUrl: props.nextUrl})
                        });
                    }}
                >
                    <FbLoginIcon className='w-4 h-4'/>
                    <span className='text-sm font-semibold leading-6 text-white'>
            Continue with Facebook
          </span>
                </Button>
            </div>
        </>
    );


}

