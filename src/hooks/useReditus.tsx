import { useEffect, useState } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { config } from '#/src/config';
import { useUser } from '#/src/libs/session/user/useUser';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

type ReditusAuthResponse = {
  authToken: string;
  payload: {
    email: string;
    first_name: string;
    last_name: string;
    company_id: string;
    company_name: string;
  };
};

export const useReditus = () => {
  const analytics = useAnalytics();
  const [user] = useUser();
  const [workspace] = useWorkspace();
  const [isWidgetLoaded, setIsWidgetLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!user || !workspace) {
      return;
    }

    const loadWidget = async () => {
      if (typeof window.gr !== 'function') {
        return;
      }

      if (isWidgetLoaded) return;

      try {
        setIsLoading(true);

        const response = await fetch('/api/reditus/auth');

        if (!response.ok) {
          throw new Error('Failed to fetch Reditus auth token');
        }

        const data: ReditusAuthResponse = await response.json();

        window.gr('loadReferralWidget', {
          product_id: config.reditusProductId,
          auth_token: data.authToken,
          user_details: data.payload
        });

        setIsWidgetLoaded(true);
      } catch (error) {
        console.error('Error loading Reditus widget:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadWidget();
  }, [user, workspace, isWidgetLoaded]);

  const showReferralProgram = () => {
    if (window.referralWidget) {
      window.referralWidget.show();
      analytics.track('reditus.referral.click');
    } else {
      console.error('Referral widget not initialized or unavailable.');
      analytics.track('reditus.referral.click');
    }
  };

  return {
    isLoading,
    showReferralProgram
  };
};
