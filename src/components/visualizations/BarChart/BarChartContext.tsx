import { createContext } from 'react';

export const BarChartContext = createContext({
  data: [],
  breakdown: '',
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
