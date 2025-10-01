import { config } from '#/src/config';
import { fetchAuthHash } from './fetchAuthHash';

export const initChurnkey = async (subscriptionId: string, customerId: string) => {
  const authHash = await fetchAuthHash(customerId);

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
