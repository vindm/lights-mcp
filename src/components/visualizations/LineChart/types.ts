export type Series = { key: string; data: SeriesDatum[]; thumbnailUrl?: string };
export type SeriesDatum = { x: Date; y: number };
export type Data = Record<string, any>;

export interface TooltipData {
  x?: number;
  y?: number;
  dateStart: string;
  thumbnailDataUrl?: string;

  [keys: string]: any;
}

interface TooltipArg {
  tooltipData: TooltipData | undefined;
  tooltipLeft: number | undefined;
  tooltipTop: number | undefined;
}

export interface UseTypedTooltipReturn extends TooltipArg {
  tooltipOpen: boolean;
  showTooltip: (arg: TooltipArg) => void;
  hideTooltip: () => void;
}
