import { ScaleLinear, ScaleLogarithmic } from 'd3-scale';
import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { ContentItemType } from '#/packages/content-item';
import { AdBreakdownSpecsLayoutMode } from '#/packages/model/types/AdBreakdownModel';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
import { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { UseSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';

export type SvgElementProps = {
  width?: number;
  height?: number;
  left?: number;
  top?: number;
};

export interface ChartProps {
  id?: string;
  disabled?: boolean;
  isStatic?: boolean;
  publicMode?: boolean;
  modelFieldsMap?: ModelFieldsMap;
  measurementOptions?: MetricsDropdownOption[];
  countAdId?: number;
  openData?: (item: any) => void;
  openMedia?: (item: any) => void;
  onExclude?: (key: string, value: any) => void;
  onExcludeOthers?: () => void;

  data?: AdBreakdownResult;
  isDataEmpty?: boolean;
  isDataError?: boolean;
  isDataLoading?: boolean;
  isDataSyncCompleted?: boolean;
  dataSyncPercentage?: number;
  shouldUseInitialData?: boolean;

  selectedColumns?: UseSelectedColumnsState[0];
  setSelectedColumns?: UseSelectedColumnsState[1];

  width: number;
  height: number;
  disableUI?: boolean;
  isWidget?: boolean;
  disableScales?: boolean;
  disableGuidelines?: boolean;
  size?: 'xs' | 'sm' | 'md';

  chartViewportRef?: React.RefObject<HTMLDivElement>;
  layoutMode?: AdBreakdownSpecsLayoutMode;
  focusedExternally?: boolean;
  focusedSeriesAxisKey?: string;
  setFocusedAxisKey?: (axisKey: string) => void;
  reportType?: ContentItemType;
}

export enum SideScreen {
  CHART = 'chart',
  SETTINGS = 'settings'
}

export type AnyYScale =
  | ScaleLinear<string | number, number>
  | ScaleLogarithmic<string | number, number>;
export type OffsetConfig = { top: number; bottom: number; left: number; right: number };
