import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { FieldGoalDirection, FieldRenderFormat } from '#/packages/model-field';

export interface Column {
  propertyName: string;
  name: string;
  renderFormat?: FieldRenderFormat;
  goalDirection?: FieldGoalDirection;
}

export enum ChartSize {
  XS = 'xs',
  SM = 'sm',
  BASE = 'base',
  BASE_COMPACT = 'baseCompact'
}

export interface MetricsListProps {
  values: Record<string, string>;
  compareValues?: Record<string, string>;
  columns: Column[];
  currency?: AdsAccount['currency'];
  colorScale?: (key: string, index?: number) => string;
  size?: MetricsListItemProps['size'];
  loading?: boolean;
  className?: string;
  ListItem?: React.FC<MetricsListItemProps>;
  focusedKey?: string;
  collapsible?: boolean;
  countAdId?: number;
  children?: React.ReactNode;
}

export interface MetricsListItemProps {
  size?: 'xxs' | 'xs' | 'sm' | 'md';
  visible?: boolean;
  active?: boolean;
  focused?: boolean;
  countAdId?: number;
  loading?: boolean;
  column: Column;
  value: string;
  compareValue: string | number | null;
  currency?: string;
  index: number;
  className?: string;
  colorScale?: (key: string) => string;
  disableMetricLabelIcon?: boolean;
  children?: React.ReactNode;
}
