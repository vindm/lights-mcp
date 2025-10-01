import { config } from '#/src/config';
import { fetchAuthHash } from './fetchAuthHash';

export const initChurnkeyFailedPayment = async (customerId: string) => {
  const authHash = await fetchAuthHash(customerId);

  if (!authHash) {
    return;
  }

  window.churnkey.check('failed-payment', {
    // Required - Authentication & identification
    customerId,
    authHash,
    appId: config.churnkeyAppId,
    provider: 'stripe',
    softWall: true,

    mode: 'test'
  });
};
