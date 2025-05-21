import { Dispatch, SetStateAction, createContext } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { Breakdown } from '#/packages/model-field/types/Breakdown';

export const AdBreakdownTableContext = createContext<{
  id: string;
  tableId: string;
  adsAccountIds?: string[];
  breakdowns: (Breakdown | CustomDimension)[];
  currency?: AdsAccount['currency'];
  isPublic?: boolean;
  withCompare?: boolean;
  focusedExternally?: boolean;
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
  focusedExternally: false,
  compareMetrics: {},
  setCompareMetrics: (value) => {
    // eslint-disable-next-line no-console
    console.log(value);
  }
});
