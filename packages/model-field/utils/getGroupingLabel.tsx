import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelField, ModelFieldType } from '#/packages/model-field/types/ModelField';

export const getGroupingLabel = (field?: ModelField) =>
  field?.fieldType === ModelFieldType.DIMENSION
    ? field.visible || field.propertyName === Breakdown.AD_ACCOUNT_ID
      ? 'ad group'
      : 'ad'
    : 'ad group';
