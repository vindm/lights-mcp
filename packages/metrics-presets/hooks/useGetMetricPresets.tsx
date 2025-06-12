import { Platform } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useMetricPresetsQuery } from '../queries/useMetricPresetsQuery';
import {
  MetricPreset,
  MetricPresetType,
  MetricPresetTypeLabels,
  UseGetMetricPresetsResult
} from '../types';

export const useGetMetricPresets = (
  platform: Platform,
  adsAccountId: AdsAccount['id']
): UseGetMetricPresetsResult => {
  const { data: presets = [], isLoading, error } = useMetricPresetsQuery(adsAccountId);

  const categories = Object.entries(
    presets.reduce<Record<string, MetricPreset[]>>((acc, preset) => {
      acc[preset.category] = [...(acc[preset.category] || []), preset];
      return acc;
    }, {})
  )
    .sort(([categoryA], [categoryB]) => {
      if (categoryA === MetricPresetType.DEFAULT) return -1;
      if (categoryB === MetricPresetType.DEFAULT) return 1;
      return 0;
    })
    .map(([categoryName, presets]) => ({
      categoryName: MetricPresetTypeLabels[categoryName as MetricPresetType] ?? categoryName,
      categoryType: categoryName as MetricPresetType,
      presets
    }));

  return { presets, categories, isLoading, error: error || null };
};
