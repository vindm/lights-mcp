import { Breakdown } from '#/src/types/Breakdown';
import { ModelField, ModelFieldType } from '#/src/types/ModelField';

export const getFieldLabel = (field?: ModelField) =>
  field?.fieldType === ModelFieldType.DIMENSION ? (field.visible ? 'ad group' : 'ad') : 'ad group';
