import { DatumSummary } from '#/src/components/visualizations/LineChart/utils';

export type Data = Record<string, any>;

export type Datum = {
  key: string;
  index: number;
  x?: number;
  x0?: number;
  x1?: number;
  y?: number;
  y0?: number;
  y1?: number;
  summary?: DatumSummary;
  [keys: string]: any;
};

export type SeriesPointWithKey = Datum[] & { key: string };

export interface TooltipData {
  x?: number;
  y?: number;

  [keys: string]: any;
}

interface TooltipArg {
  left: number;
  tooltipData: TooltipData | undefined;
  tooltipLeft: number | undefined;
  tooltipTop: number | undefined;
}

export interface UseTypedTooltipReturn extends TooltipArg {
  tooltipOpen: boolean;
  showTooltip: (arg: TooltipArg) => void;
  hideTooltip: () => void;
}

export interface SeriesConfig<T = any> {
  series: SeriesPointWithKey[];
  ancestors: {
    x: (d: Datum) => T;
    x0?: (d: Datum) => T;
    x1?: (d: Datum) => T;
    y: (d: Datum) => T;
    y0?: (d: Datum) => T;
    y1?: (d: Datum) => T;
  };
  scales: {
    x: (d: Datum) => T;
    x0?: (d: Datum) => T;
    x1?: (d: Datum) => T;
    y: (d: Datum) => T;
    y0?: (d: Datum) => T;
    y1?: (d: Datum) => T;
  };
}
