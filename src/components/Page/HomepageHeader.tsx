'use client';

import { useFlag } from '@unleash/nextjs';
import { useUser } from '#/src/libs/session/user/useUser';
import { PageHeader } from './PageHeader';

const getTimeOfDay = () => {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 21) return 'evening';

  return 'night';
};

export const HomepageHeader = () => {
  const isHomepageWarmWelcomingEnabled = useFlag('superads.homepage-warm-welcoming');
  const userFirstName = useUser()?.[0]?.user?.firstName;

  const title = isHomepageWarmWelcomingEnabled
    ? `Good ${getTimeOfDay()}${userFirstName ? `, ${userFirstName}` : ''}`
    : 'Home';

  return (
    <PageHeader
      title={title}
      subtitle={
        'Welcome to Superads, simple and powerful ad analytics that helps everyone make better decisions.'
      }
    />
  );
};
