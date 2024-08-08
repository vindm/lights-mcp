import { ScaleLinear, ScaleLogarithmic } from 'd3-scale';
import { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { UseSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';

export type SvgElementProps = {
  width?: number;
  height?: number;
  left?: number;
  top?: number;
};

export interface ChartProps {
  id: string;
  publicMode?: boolean;
  modelFieldsMap?: ModelFieldsMap;
  measurementOptions?: MetricsDropdownOption[];

  data?: AdBreakdownResult;

  selectedColumns: UseSelectedColumnsState[0];
  setSelectedColumns: UseSelectedColumnsState[1];

  isDataEmpty?: boolean;
  isDataError?: boolean;
  isDataLoading?: boolean;
  isDataSyncCompleted?: boolean;
  dataSyncPercentage?: number;

  width: number;
  height: number;
  countAdId?: number;
  openData?: (item: any) => void;
  openMedia?: (item: any) => void;
}

export enum SideScreen {
  CHART = 'chart',
  SETTINGS = 'settings'
}

export type AnyYScale =
  | ScaleLinear<string | number, number>
  | ScaleLogarithmic<string | number, number>;
export type OffsetConfig = { top: number; bottom: number; left: number; right: number };
