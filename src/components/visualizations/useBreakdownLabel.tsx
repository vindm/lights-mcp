import { Breakdown } from '#/src/types/Breakdown';
import { ModelField, ModelFieldType } from '#/src/types/ModelField';

export const getFieldLabel = (field?: ModelField) =>
  field?.fieldType === ModelFieldType.DIMENSION
    ? breakdownLabels[field.propertyName] || field.name.toLowerCase()
    : 'group';

export const breakdownLabels: Record<string, string> = {
  [Breakdown.AD_ID]: 'Ad',
  [Breakdown.AD_NAME]: 'Ad Name',
  [Breakdown.ADSET_NAME]: 'Adset',
  [Breakdown.CAMPAIGN_NAME]: 'Campaign'
};
