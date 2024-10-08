import { ModelField, ModelFieldType } from '#/packages/model-fields/types/ModelField';
import { Breakdown } from '#/src/types/Breakdown';

export const getFieldLabel = (field?: ModelField) =>
  field?.fieldType === ModelFieldType.DIMENSION ? (field.visible ? 'ad group' : 'ad') : 'ad group';
