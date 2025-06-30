import { config } from '#/src/config';

export const initChurnkey = async (subscriptionId: string, customerId: string) => {
  if (typeof window === 'undefined') {
    return;
  }

  const authHash = await fetch('/api/churnkey', {
    method: 'POST',
    body: JSON.stringify({ customerId })
  })
    .then((res) => res.json())
    .then((data) => data.userHash);

  if (!authHash) {
    return;
  }

  window.churnkey.init('show', {
    subscriptionId,
    customerId,
    authHash,
    appId: config.churnkeyAppId,
    mode: 'live',
    provider: 'stripe',
    record: true
  });
};
