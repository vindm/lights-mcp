import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useModelFields } from '#/packages/model-field/hooks/useModelFields';
import { ModelField, ModelFieldType } from '#/packages/model-field/types/ModelField';

export const useGroupedDimensionModelFields = (
  adsAccountId?: AdsAccount['id'],
  opts: {
    exclude?: string[];
    include?: string[];
    includeDynamic?: boolean;
    includeNonVisible?: boolean;
  } = {}
): Partial<Record<string, ModelField['groupName'][]>> => {
  const { modelFields } = useModelFields(adsAccountId);

  const dimensionsByGroups: Partial<Record<string, ModelField['groupName'][]>> = (modelFields || [])
    .filter(
      (field) =>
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
