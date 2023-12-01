import { createContext } from 'react';

export const LineChartContext = createContext({
  data: [],
  breakdown: '',
  xBandwidth: 0,
  includeThumbnail: false,
  openData: (data: any) => {
    console.log(data);
  }
});
