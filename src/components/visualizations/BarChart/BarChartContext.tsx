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
  setDisableToolTip: (disabled: boolean) => void;
}>({
  data: [],
  breakdown: undefined,
  xColorScale: (key: string) => 'primary-5',
  xBandwidth: 0,
  includeThumbnail: false,
  setDisableToolTip: (disabled) => {
    console.log('setDisableToolTip', disabled);
  },
  openData: (data: any) => {
    console.log(data);
  },
  openMedia: (data: any) => {
    console.log(data);
  }
});
