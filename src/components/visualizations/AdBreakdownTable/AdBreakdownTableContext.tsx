import { Dispatch, SetStateAction, createContext } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Breakdown } from '#/packages/model-field/types/Breakdown';

export const AdBreakdownTableContext = createContext<{
  id: string;
  tableId: string;
  adsAccountIds?: string[];
  breakdowns: Breakdown[];
  currency?: AdsAccount['currency'];
  isPublic?: boolean;
  withCompare?: boolean;
  compareMetrics: Record<string, boolean>;
  setCompareMetrics: Dispatch<SetStateAction<Record<string, boolean>>>;
}>({
  id: '',
  tableId: '',
  adsAccountIds: [],
  breakdowns: [],
  currency: 'USD',
  isPublic: false,
  withCompare: false,
  compareMetrics: {},
  setCompareMetrics: (value) => console.log(value)
});
