import { createContext } from 'react';
import { AdsAccount } from '#/src/types/AdsAccount';
import { ModelField } from '#/src/types/ModelField';
import type { Data } from './types';

export const LineChartContext = createContext<{
  data: Data[];
  breakdown: string;
  includeThumbnail: boolean;
  openData?: (data: any) => void;
  openMedia?: (data: any) => void;
  currency?: string;
  adsAccount?: AdsAccount;
}>({
  data: [],
  breakdown: '',
  includeThumbnail: false,
  openData: (data) => {
    console.log(data);
  },
  openMedia: (data) => {
    console.log(data);
  }
});
