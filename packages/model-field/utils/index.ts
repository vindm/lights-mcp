import { isMeasurableField } from '#/packages/model-field/constants/modelFields';
import {
  FieldRenderFormat,
  ModelField,
  ModelFieldGroupName,
  ModelFieldType,
  SuperadsMetrics
} from '#/packages/model-field/types/ModelField';
import { Breakdown } from '../types/Breakdown';

export const isChannelDimension = (field: ModelField) =>
  field.fieldType === ModelFieldType.DIMENSION && field.groupName === 'Default';

export const isCustomDimension = (field: ModelField) =>
  field.fieldType === ModelFieldType.CUSTOM_DIMENSION ||
  (field.fieldType === ModelFieldType.DIMENSION &&
    field.groupName === ModelFieldGroupName.CUSTOM_DIMENSION);

export const isCompareDimension = (field: ModelField) =>
  isCustomDimension(field) && field.name.includes(' vs. ');

export const isAIDimension = (field?: ModelField) =>
  field?.fieldType === ModelFieldType.DIMENSION &&
  field?.groupName === ModelFieldGroupName.AI_DIMENSION;

export const isDimension = (field?: ModelField) =>
  field &&
  (field.fieldType === ModelFieldType.DIMENSION ||
    field.fieldType === ModelFieldType.CUSTOM_DIMENSION);

export const getDimensionFields = (
  modelFields?: ModelField[],
  opts: { includeNotVisible?: boolean; includeDynamic?: boolean } = {}
) => {
  const { includeNotVisible = false, includeDynamic = false } = opts;

  return (
    modelFields?.filter(
      (field) =>
        field.fieldType === ModelFieldType.DIMENSION &&
        (includeNotVisible || field.visible) &&
        (includeDynamic || !field.propertyName.startsWith('dynamic')) &&
        !field.propertyName.startsWith('ai')
    ) || []
  );
};
export const getCustomDimensionFields = (modelFields?: ModelField[]) => {
  return (
    modelFields?.filter(
      (field) => field.visible && field.fieldType === ModelFieldType.CUSTOM_DIMENSION
    ) || []
  );
};
export const getMeasurementFields = (modelFields?: ModelField[]) => {
  return (
    modelFields?.filter(
      (field) =>
        field.visible &&
        field.fieldType !== ModelFieldType.CUSTOM_DIMENSION &&
        field.fieldType !== ModelFieldType.DIMENSION
    ) || []
  );
};

export const isMeasurementField = (field: ModelField) =>
  field?.visible && !isDimension(field) && isMeasurableField(field.propertyName);

// TODO: Group name should be foundation
export const isSuperadsMetric = (propertyName?: string) =>
  propertyName && Object.values(SuperadsMetrics).includes(propertyName as SuperadsMetrics);

export const isActiveStatusMetric = (propertyName?: string) => propertyName === 'activeStatus';

export const updateModelField = (field: ModelField) => {
  const isBreakdownField = [Breakdown.AD_ACCOUNT_ID, Breakdown.PLATFORM].includes(
    field.propertyName as Breakdown
  );

  if (isBreakdownField) {
    return { ...field, includeThumbnail: true };
  }

  if (isSuperadsMetric(field.propertyName)) {
    return { ...field, renderFormat: FieldRenderFormat.SUPERADS_SCORE };
  }

  if (isActiveStatusMetric(field.propertyName)) {
    return { ...field, renderFormat: FieldRenderFormat.ACTIVE_STATUS };
  }

  return field;
};
