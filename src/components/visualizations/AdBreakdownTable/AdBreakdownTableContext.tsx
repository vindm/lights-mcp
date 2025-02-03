import { Dispatch, SetStateAction, createContext } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

export const AdBreakdownTableContext = createContext<{
  id: string;
  tableId: string;
  adsAccountIds?: string[];
  currency?: AdsAccount['currency'];
  withCompare?: boolean;
  compareMetrics: Record<string, boolean>;
  setCompareMetrics: Dispatch<SetStateAction<Record<string, boolean>>>;
}>({
  id: '',
  tableId: '',
  adsAccountIds: [],
  currency: 'USD',
  withCompare: false,
  compareMetrics: {},
  setCompareMetrics: (value) => console.log(value)
});
