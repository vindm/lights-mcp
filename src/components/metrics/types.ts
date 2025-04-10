import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ModelField } from '#/packages/model-field';
import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';

export interface MetricsListProps {
  items: { key: Breakdown; value: any }[];
  currency?: AdsAccount['currency'];
  modelFieldsMap?: ModelFieldsMap;
  colorScale?: (key: string, index?: number) => string;
  size?: MetricsListItemProps['size'];
  loading?: boolean;
  className?: string;
  ListItem?: React.FC<MetricsListItemProps>;
  focusedKey?: string;
  collapsible?: boolean;
  children?: React.ReactNode;
}

export interface MetricsListItemProps {
  size?: 'xs' | 'sm' | 'md';
  visible?: boolean;
  active?: boolean;
  focused?: boolean;
  loading?: boolean;
  item: { key: string; value: any; compareValue?: any };
  field?: ModelField;
  currency?: string;
  index: number;
  className?: string;
  colorScale?: (key: string) => string;
  disableMetricLabelIcon?: boolean;
}

export enum SuperadsMetrics {
  HOOK_SCORE = 'hookScore',
  HOLD_SCORE = 'holdScore',
  CONVERSION_SCORE = 'conversionScore',
  CLICK_SCORE = 'clickScore',
  ENGAGEMENT_SCORE = 'engagementScore'
}
