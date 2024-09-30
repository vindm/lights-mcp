import { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { ModelField, ModelFieldType } from '#/src/types/ModelField';

export function getMeasurementOptions(
  modelFields?: ModelField[]
): MetricsDropdownOption[] | undefined {
  const measurementFilter = (it: ModelField) =>
    [ModelFieldType.MEASUREMENT, ModelFieldType.CALCULATED].includes(it.fieldType) && it.visible;

  return modelFields?.filter(measurementFilter).map((it) => ({
    label: it.name,
    value: it.propertyName,
    group: it.groupName.endsWith(' metrics') ? it.groupName : `${it.groupName} metrics`,
    description: it.description
  }));
}
