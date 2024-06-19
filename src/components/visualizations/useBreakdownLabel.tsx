import { Breakdown } from '#/src/types/Breakdown';
import { ModelField, ModelFieldType } from '#/src/types/ModelField';

export const getFieldLabel = (field?: ModelField) =>
  field?.fieldType === ModelFieldType.DIMENSION ? (field.visible ? 'ad group' : 'ad') : 'ad group';

export const breakdownLabels: Record<string, string> = {
  [Breakdown.AD_ID]: 'Ad',
  [Breakdown.CREATIVE_ID]: 'Ad'
};
