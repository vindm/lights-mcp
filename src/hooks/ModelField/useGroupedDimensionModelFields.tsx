import { useModelFields } from '#/src/hooks/useModelFields';
import { AdsAccount } from '#/src/types/AdsAccount';
import { ModelField, ModelFieldGroupName } from '#/src/types/ModelField';
import { isChannelDimension, isCustomDimension, isDimension } from '#/src/utils/model-fields';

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
        isDimension(field) &&
        !opts.exclude?.includes(field.propertyName) &&
        (opts.include?.includes(field.propertyName) ||
          ((opts.includeDynamic || !field.propertyName.startsWith('dynamic')) &&
            (opts.includeNonVisible || field.visible)))
    )
    .reduce((acc, field) => {
      let groupName = field.groupName as string;

      if (isChannelDimension(field) && groupName === 'Default') {
        groupName = ModelFieldGroupName.CHANNEL_DIMENSION;
      } else if (isCustomDimension(field) && groupName === 'Custom') {
        groupName = ModelFieldGroupName.CUSTOM_DIMENSION;
      }

      return {
        ...acc,
        [groupName]: [...(acc[groupName] || []), field.propertyName]
      };
    }, {});

  return dimensionsByGroups;
};
