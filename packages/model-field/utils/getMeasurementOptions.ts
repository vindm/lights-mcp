import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { ModelField, ModelFieldType } from '#/packages/model-field/types/ModelField';
import { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { SUPERADS_SCORE_GROUP_NAME } from '../constants/superadsScore';
import { Breakdown } from '../types';

export function getMeasurementOptions(
  modelFields?: ModelField[],
  breakdowns?: (Breakdown | CustomDimension)[],
  clean?: boolean
): MetricsDropdownOption[] | undefined {
  const measurementFilter = (it: ModelField) =>
    [ModelFieldType.MEASUREMENT, ModelFieldType.CALCULATED].includes(it.fieldType) && it.visible;

  const filterSuperadsScores = (it: ModelField) => {
    if (clean) {
      return it;
    }

    if (it.groupName?.includes(SUPERADS_SCORE_GROUP_NAME)) {
      if (breakdowns?.some((it) => it === Breakdown.AD_NAME || it === Breakdown.CREATIVE)) {
        return it;
      }
      return false;
    }

    return it;
  };

  return modelFields
    ?.filter(measurementFilter)
    .filter(filterSuperadsScores)
    .map((it) => ({
      label: it.name,
      value: it.propertyName,
      group: it.groupName?.endsWith(' metrics') ? it.groupName : `${it.groupName} metrics`,
      description: it.description
    }));
}
