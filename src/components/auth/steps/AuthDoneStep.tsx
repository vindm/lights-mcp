'use client';
import { cookies } from 'next/headers';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { fetchUserAttributes } from 'aws-amplify/auth';
import { datadogRum } from '@datadog/browser-rum';
import backendHttpClient from '#/src/api/backendHttpClient';
import { useAnalytics } from '#/src/app/analytics';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { AuthRedirectingMessage } from '#/src/components/auth/AuthenticationLayout';
import { AuthenticationFlowType } from '#/src/components/auth/AuthenticationFlowType';

interface AuthDoneStepProps {
  nextUrl: string;
  type: AuthenticationFlowType;
}

export default function AuthDoneStep(props: AuthDoneStepProps) {
  const analytics = useAnalytics();
  const navigate = useRouter();
  const setWorkspace = useWorkspace()[1];
  const [triggered, setTriggered] = useState(false);
  useEffect(() => {
    if (!triggered) {
      setTriggered(true);
      fetchUserAttributes()
        .then((uAttr) => {
          if (uAttr.sub) {
            analytics.identify(uAttr.sub, {
              lastName: uAttr.family_name,
              firstName: uAttr.given_name,
              email: uAttr.email
            });
            datadogRum.setUser({
              id: uAttr.email,
              name: `${uAttr.given_name} ${uAttr.family_name}`,
              email: uAttr.email
            });
            analytics.track(props.type.toString().toLowerCase(), {
              fbp: cookies().get('_fbp'),
              fbc: cookies().get('_fbc')
            });
          }
        })
        .then(() => backendHttpClient.get('/user/me'))
        .then(() => setWorkspace(null))
        .then(() => navigate.push(props.nextUrl));
    }
  }, [analytics]);

  return <AuthRedirectingMessage />;
}
