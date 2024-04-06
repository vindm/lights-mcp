import { createContext } from 'react';
import type { Data } from './types';

export const LineChartContext = createContext<{
  data: Data[];
  breakdown: string;
  includeThumbnail: boolean;
  openData?: (data: any) => void;
  openMedia?: (data: any) => void;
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
