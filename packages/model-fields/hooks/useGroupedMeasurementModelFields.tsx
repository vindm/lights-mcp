import { useModelFields } from '#/packages/model-fields/hooks/useModelFields';
import { ModelField } from '#/packages/model-fields/types/ModelField';
import { isDimension } from '#/packages/model-fields/utils';
import { AdsAccount } from '#/src/types/AdsAccount';

export const useGroupedMeasurementModelFields = (
  adsAccountId?: AdsAccount['id'],
  opts: {
    exclude?: string[];
    include?: string[];
    includeDynamic?: boolean;
    includeNonVisible?: boolean;
  } = {}
): Partial<Record<string, ModelField['groupName'][]>> => {
  const { modelFields } = useModelFields(adsAccountId);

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
