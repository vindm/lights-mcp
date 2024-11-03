import { createContext } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';

export const AdBreakdownTableContext = createContext<{
  id: string;
  tableId: string;
  adsAccountIds?: string[];
  currency?: AdsAccount['currency'];
}>({
  id: '',
  tableId: '',
  adsAccountIds: [],
  currency: 'USD'
});
