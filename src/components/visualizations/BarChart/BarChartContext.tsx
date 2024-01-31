import { createContext } from 'react';
import type { Breakdown } from '#/src/types/Breakdown';

export const BarChartContext = createContext({
  data: [] as Record<string, any>[],
  breakdown: '' as Breakdown,
  xColorScale: (key: string) => 'primary-5' as string,
  xBandwidth: 0,
  includeThumbnail: false,
  openData: (data: any) => {
    console.log(data);
  },
  openMedia: (data: any) => {
    console.log(data);
  }
});
