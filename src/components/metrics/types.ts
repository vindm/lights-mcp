import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ModelField } from '#/packages/model-field';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';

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
  withPrevValue?: boolean;
  children?: React.ReactNode;
}

export interface MetricsListItemProps {
  size?: 'xs' | 'sm' | 'md';
  visible?: boolean;
  active?: boolean;
  focused?: boolean;
  loading?: boolean;
  item: {
    key: string;
    value: any;
    compareValue?: any;
    countAdId?: number;
    children?: React.ReactNode;
  };
  field?: ModelField;
  currency?: string;
  index: number;
  className?: string;
  colorScale?: (key: string) => string;
  disableMetricLabelIcon?: boolean;
  withPrevValue?: boolean;
  children?: React.ReactNode;
}
