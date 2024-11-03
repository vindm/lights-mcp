import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelField, ModelFieldType } from '#/packages/model-field/types/ModelField';

export const getGroupingLabel = (field?: ModelField) =>
  field
    ? field?.propertyName === Breakdown.AD_ACCOUNT_ID
      ? 'account name'
      : field.name
    : 'ad group';
