import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { ModelField } from '#/packages/model-field/types/ModelField';
import { isDimension } from '#/packages/model-field/utils';

export const useGroupedMeasurementModelFields = (
  adsAccountIds?: AdsAccount['id'][],
  opts: {
    exclude?: string[];
    include?: string[];
    includeDynamic?: boolean;
    includeNonVisible?: boolean;
  } = {}
): Partial<Record<string, ModelField['groupName'][]>> => {
  const { modelFields } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const measurementsByGroups: Partial<Record<string, ModelField['groupName'][]>> = (
    modelFields || []
  )
    .filter(
      (field) =>
        !isDimension(field) &&
        !opts.exclude?.includes(field.propertyName) &&
        (opts.include?.includes(field.propertyName) ||
          ((opts.includeDynamic || !field.propertyName.startsWith('dynamic')) &&
            (opts.includeNonVisible || field.visible)))
    )
    .reduce((acc, field) => {
      const groupName = field.groupName as string;

      return {
        ...acc,
        [groupName]: [...(acc[groupName] || []), field.propertyName]
      };
    }, {});

  return measurementsByGroups;
};
