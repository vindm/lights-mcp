import { createContext } from 'react';
import { AdsAccount } from '#/src/types/AdsAccount';

export const AdBreakdownTableContext = createContext<{
  currency?: AdsAccount['currency'];
}>({
  currency: 'USD'
});
