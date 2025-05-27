'use client';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { AuthProvider, identifyUser, useAnalytics, useTrackUserAuth } from '#/packages/analytics';
import { AuthenticationFlowType } from '#/packages/authentication/components/AuthenticationFlowType';
import { AuthRedirectingMessage } from '#/packages/authentication/components/AuthRedirecting';

interface AuthDoneStepProps {
  nextUrl: string;
  type: AuthenticationFlowType;
  source?: string;
}

export default function AuthDoneStep(props: AuthDoneStepProps) {
  const analytics = useAnalytics();
  const navigate = useRouter();
  const [triggered, setTriggered] = useState(false);

  const trackUserAuth = useTrackUserAuth();

  useEffect(() => {
    if (!triggered) {
      setTriggered(true);

      const timeout = setTimeout(() => {
        identifyUser(analytics)
          .then(() => trackUserAuth({ provider: AuthProvider.EMAIL, source: props.source }))
          .then(() => navigate.push(props.nextUrl));
      }, 1000);

      return () => clearTimeout(timeout);
    }
  }, [analytics]);

  return <AuthRedirectingMessage />;
}
