import { createContext } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';

export const AdBreakdownTableContext = createContext<{
  currency?: AdsAccount['currency'];
}>({
  currency: 'USD'
});
