import { createContext } from 'react';
import type { Breakdown } from '#/src/types/Breakdown';

export const BarChartContext = createContext<{
  data: Record<string, any>[];
  breakdown?: Breakdown;
  xColorScale: (key: string) => string;
  xBandwidth: number;
  includeThumbnail?: boolean;
  openData?: (data: any) => void;
  openMedia?: (data: any) => void;
}>({
  data: [],
  breakdown: undefined,
  xColorScale: (key: string) => 'primary-5',
  xBandwidth: 0,
  includeThumbnail: false,
  openData: (data: any) => {
    console.log(data);
  },
  openMedia: (data: any) => {
    console.log(data);
  }
});
