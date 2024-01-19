'use client';
import { useEffect, useState } from 'react';
import { fetchUserAttributes } from 'aws-amplify/auth';
import backendHttpClient from '#/src/api/backendHttpClient';
import { useAnalytics } from '#/src/app/analytics';
import { useRouter } from 'next/navigation';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';

interface AuthDoneStepProps {
  nextUrl: string;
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
          }
        })
        .then(() => backendHttpClient.get('/user/me'))
        .then(() => setWorkspace(null))
        .then(() => navigate.push(props.nextUrl));
    }
  }, [analytics]);
  return <div>Redirecting...</div>;
}
