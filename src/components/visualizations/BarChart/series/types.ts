export type Bar = {
  index: number;
  key: string;
  value: number;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  countAdId: number;
};

export type BarGroup = {
  index: number;
  key: string;
  xKey: string;
  x0: number;
  width: number;
  summary: BarGroupSummary;
  barStacks: BarStack[];
};

export type BarGroupSummary = {
  totals: Record<string, number>;

  totalsByGroup: Record<string, number>;
  averages: Record<string, number>;
};

export type BarStack = {
  x: number;
  y: number;
  key: string;
  xKey: string;
  index: number;
  width: number;
  height: number;
  value: number;
  bars: Bar[];
  countAdId: number;
  dashed: boolean;
};
