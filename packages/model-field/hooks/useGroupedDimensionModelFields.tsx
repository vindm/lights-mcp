import { useMemo, useRef } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import {
  ModelField,
  ModelFieldGroupName,
  ModelFieldType
} from '#/packages/model-field/types/ModelField';

export const useGroupedDimensionModelFields = (
  adsAccountIds?: AdsAccount['id'][],
  opts: {
    exclude?: string[];
    excludeTypes?: ModelFieldType[];
    excludeGroups?: ModelFieldGroupName[];
    include?: (string | null)[];
    includeDynamic?: boolean;
    includeNonVisible?: boolean;
  } = {}
): Partial<Record<string, ModelField['groupName'][]>> => {
  const { modelFields } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const used = useRef({});

  const dimensionsByGroups: Partial<Record<string, ModelField['groupName'][]>> = useMemo(() => {
    used.current = {};

    return (modelFields || [])
      .filter((field) => {
        return (
          (!used.current[field.propertyName] || (used.current[field.propertyName] = true)) &&
          (field.fieldType === ModelFieldType.DIMENSION ||
            field.fieldType === ModelFieldType.CUSTOM_DIMENSION) &&
          !opts.excludeTypes?.includes(field.fieldType) &&
          !opts.excludeGroups?.includes(field.groupName) &&
          !opts.exclude?.includes(field.propertyName) &&
          (opts.include?.includes(field.propertyName) ||
            ((opts.includeDynamic || !field.propertyName.startsWith('dynamic')) &&
              (opts.includeNonVisible || field.visible)))
        );
      })
      .reduce(
        (acc, field) => ({
          ...acc,
          [field.groupName]: [...(acc[field.groupName] || []), field.propertyName]
        }),
        {}
      );
  }, [
    modelFields,
    opts.excludeTypes,
    opts.excludeGroups,
    opts.exclude,
    opts.include,
    opts.includeDynamic,
    opts.includeNonVisible
  ]);

  return dimensionsByGroups;
};
