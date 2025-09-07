import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { ModelField, ModelFieldType } from '#/packages/model-field/types/ModelField';
import { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { Breakdown } from '../types';

export function getMeasurementOptions(
  modelFields?: ModelField[],
  breakdowns?: (Breakdown | CustomDimension)[],
  clean?: boolean
): MetricsDropdownOption[] | undefined {
  const measurementFilter = (it: ModelField) =>
    [
      ModelFieldType.MEASUREMENT,
      ModelFieldType.CALCULATED,
      ModelFieldType.DYNAMIC_MEASUREMENT
    ].includes(it.fieldType) && it.visible;

  const filterSuperadsScores = (it: ModelField) => {
    if (clean) {
      return it;
    }

    return it;
  };

  return modelFields
    ?.filter(measurementFilter)
    .filter(filterSuperadsScores)
    .map((it) => ({
      id: it.propertyName,
      label: it.name,
      value: it.propertyName,
      group: it.groupName?.endsWith(' metrics') ? it.groupName : `${it.groupName} metrics`,
      description: it.description
    }));
}
