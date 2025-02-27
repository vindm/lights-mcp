import { ScaleLinear, ScaleLogarithmic } from 'd3-scale';
import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { UseSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';

export type SvgElementProps = {
  width?: number;
  height?: number;
  left?: number;
  top?: number;
};

export interface ChartProps {
  id: string;
  disabled?: boolean;
  isStatic?: boolean;
  publicMode?: boolean;
  modelFieldsMap?: ModelFieldsMap;
  measurementOptions?: MetricsDropdownOption[];
  countAdId?: number;
  openData?: (item: any) => void;
  openMedia?: (item: any) => void;
  onExclude?: (key: string, value: any) => void;

  data?: AdBreakdownResult;
  isDataEmpty?: boolean;
  isDataError?: boolean;
  isDataLoading?: boolean;
  isDataSyncCompleted?: boolean;
  dataSyncPercentage?: number;

  selectedColumns?: UseSelectedColumnsState[0];
  setSelectedColumns: UseSelectedColumnsState[1];

  width: number;
  height: number;
  disableUI?: boolean;
  isWidget?: boolean;
  disableScales?: boolean;
  size?: 'xs' | 'sm' | 'md';
}

export enum SideScreen {
  CHART = 'chart',
  SETTINGS = 'settings'
}

export type AnyYScale =
  | ScaleLinear<string | number, number>
  | ScaleLogarithmic<string | number, number>;
export type OffsetConfig = { top: number; bottom: number; left: number; right: number };
