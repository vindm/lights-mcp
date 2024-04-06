import { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { ModelField } from '#/src/types/ModelField';

export type ChartMargin = { left: number; top: number; right: number; bottom: number };

export interface ChartProps {
  id: string;
  disabled?: boolean;
  modelFields?: ModelField[];
  measurementOptions?: MetricsDropdownOption[];

  data?: AdBreakdownResult;
  isDataEmpty?: boolean;
  isDataError?: boolean;
  isDataLoading?: boolean;

  width: number;
  height: number;
  countAdId?: number;
  openData?: (item: any) => void;
  openMedia?: (item: any) => void;
}
