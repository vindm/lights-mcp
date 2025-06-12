import { Platform } from '../ads-account/constants/Platform';
import { AdsAccount } from '../ads-account/types/AdsAccount';
import { Workspace } from '../workspace/types/Workspace';

export enum MetricPresetType {
  USER = 'USER',
  DEFAULT = 'DEFAULT'
}

export const MetricPresetTypeLabels = {
  [MetricPresetType.USER]: 'Workspace presets',
  [MetricPresetType.DEFAULT]: 'Default presets'
};

export interface MetricPreset {
  id: string;
  workspaceId: Workspace['id'];
  metrics: string[];
  name: string;
  visible: boolean;
  category: MetricPresetType;
  platform: Platform;
  adsAccountId: AdsAccount['id'];
  rename?: boolean;
}

export type MetricPresetsQueryKey = [string, Workspace['id'], AdsAccount['id']];

export interface CategoryPreset {
  categoryName: (typeof MetricPresetTypeLabels)[keyof typeof MetricPresetTypeLabels];
  categoryType: MetricPresetType;
  presets: MetricPreset[];
}

export interface UseGetMetricPresetsResult {
  presets: MetricPreset[];
  categories: CategoryPreset[];
  isLoading: boolean;
  error: Error | null;
}

export enum MetricPresetAction {
  RENAME = 'RENAME',
  DUPLICATE = 'DUPLICATE',
  DELETE = 'DELETE'
}
