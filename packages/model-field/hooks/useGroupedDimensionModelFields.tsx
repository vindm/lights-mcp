import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { ModelField, ModelFieldType } from '#/packages/model-field/types/ModelField';

export const useGroupedDimensionModelFields = (
  adsAccountIds?: AdsAccount['id'][],
  opts: {
    exclude?: string[];
    include?: (string | null)[];
    includeDynamic?: boolean;
    includeNonVisible?: boolean;
  } = {}
): Partial<Record<string, ModelField['groupName'][]>> => {
  const { modelFields } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const used = {};

  const dimensionsByGroups: Partial<Record<string, ModelField['groupName'][]>> = (modelFields || [])
    .filter(
      (field) =>
        (!used[field.propertyName] || (used[field.propertyName] = true)) &&
        field.fieldType === ModelFieldType.DIMENSION &&
        !opts.exclude?.includes(field.propertyName) &&
        (opts.include?.includes(field.propertyName) ||
          ((opts.includeDynamic || !field.propertyName.startsWith('dynamic')) &&
            (opts.includeNonVisible || field.visible)))
    )
    .reduce(
      (acc, field) => ({
        ...acc,
        [field.groupName]: [...(acc[field.groupName] || []), field.propertyName]
      }),
      {}
    );

  return dimensionsByGroups;
};
