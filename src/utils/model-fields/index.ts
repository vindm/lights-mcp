import { ModelField, ModelFieldGroupName, ModelFieldType } from '#/src/types/ModelField';

export const isChannelDimension = (field: ModelField) =>
  field.fieldType === ModelFieldType.DIMENSION &&
  (field.groupName === 'Channel Dimension' || field.groupName === 'Default');

export const isCustomDimension = (field: ModelField) =>
  field.fieldType === ModelFieldType.CUSTOM_DIMENSION ||
  (field.fieldType === ModelFieldType.DIMENSION &&
    field.groupName === ModelFieldGroupName.CUSTOM_DIMENSION);

export const isAIDimension = (field: ModelField) =>
  field.fieldType === ModelFieldType.DIMENSION &&
  field.groupName === ModelFieldGroupName.AI_DIMENSION;

export const isDimension = (field: ModelField) =>
  field.fieldType === ModelFieldType.DIMENSION ||
  field.fieldType === ModelFieldType.CUSTOM_DIMENSION;
