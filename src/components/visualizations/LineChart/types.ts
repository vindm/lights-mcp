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
  [keys: string]: any;
};

export type SeriesPointWithKey = Datum[] & { key: string };

export interface TooltipData {
  x?: number;
  y?: number;
  dateStart: string;
  thumbnailDataUrl?: string;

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

export interface SeriesConfig {
  series: SeriesPointWithKey[];
  ancestors: {
    x: (d: Datum) => any;
    x0?: (d: Datum) => any;
    x1?: (d: Datum) => any;
    y: (d: Datum) => any;
    y0?: (d: Datum) => any;
    y1?: (d: Datum) => any;
  };
  scales: {
    x: (d: Datum) => any;
    x0?: (d: Datum) => any;
    x1?: (d: Datum) => any;
    y: (d: Datum) => any;
    y0?: (d: Datum) => any;
    y1?: (d: Datum) => any;
  };
}
