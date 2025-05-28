'use client';
import React, { useEffect, useRef } from 'react';
import { AuthProvider, useIdentifyUser, useTrackUserAuth } from '#/packages/analytics';
import { AuthenticationFlowType } from '#/packages/authentication/components/AuthenticationFlowType';
import { AuthRedirectingMessage } from '#/packages/authentication/components/AuthRedirecting';

interface AuthDoneStepProps {
  nextUrl: string;
  type: AuthenticationFlowType;
  source?: string;
}

export default function AuthDoneStep(props: AuthDoneStepProps) {
  const triggeredRef = useRef(false);

  const trackUserAuth = useTrackUserAuth();
  const identifyUser = useIdentifyUser();

  useEffect(() => {
    if (triggeredRef.current) {
      return;
    }

    triggeredRef.current = true;

    const timeout = setTimeout(() => {
      identifyUser()
        .then(() => {
          return trackUserAuth(
            {
              provider: AuthProvider.EMAIL,
              source: props.source
            },
            { redirectTo: props.nextUrl }
          );
        })
        .catch((err) => {
          console.error(err);
          window.location.replace('/logout');
        });
    }, 1000);

    return () => timeout && clearTimeout(timeout);
  }, [identifyUser, trackUserAuth, props.nextUrl, props.source]);

  return <AuthRedirectingMessage />;
}
