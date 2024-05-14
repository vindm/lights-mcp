import { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { ModelField } from '#/src/types/ModelField';

export function getMeasurementOptions(
  modelFields?: ModelField[]
): MetricsDropdownOption[] | undefined {
  const measurementFilter = (it: ModelField) =>
    ['MEASUREMENT', 'CALCULATED'].includes(it.fieldType) && it.visible;

  return modelFields?.filter(measurementFilter).map((it) => ({
    label: it.name,
    value: it.propertyName,
    group: it.groupName,
    description: it.description
  }));
}
