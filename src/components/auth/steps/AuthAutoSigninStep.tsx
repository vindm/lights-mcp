'use client';
import { Alert } from '#/packages/ui/src/components/Alert';
import { autoSignIn } from '@aws-amplify/auth';
import { useEffect, useState } from 'react';
import { SignInOutput } from 'aws-amplify/auth';

interface AuthAutoSigninStepProps {
  onNext(output: SignInOutput): void;
}

export function AuthAutoSigninStep(props: AuthAutoSigninStepProps) {
  const [error, setError] = useState();
  useEffect(() => {
    autoSignIn()
      .then((output) => {
        props.onNext(output);
      })
      .catch((error) => {
        console.log(error);
        setError(error);
      });
    // handle sign-in steps
  }, []);
  if (error) {
    return <Alert>Something went wrong</Alert>;
  }
  return <div>Signing in...</div>;
}
