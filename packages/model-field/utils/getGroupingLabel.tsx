import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { isCompareDimension } from '#/packages/model-field';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelField } from '#/packages/model-field/types/ModelField';

export const getGroupingLabel = (
  field?: ModelField,
  opts?: { customBreakdowns?: CustomDimension[] }
): string => {
  if (
    [Breakdown.AD_ACCOUNT_ID, Breakdown.AD_ACCOUNT_NAME].includes(field?.propertyName as Breakdown)
  ) {
    return 'Account name';
  }

  if (field && isCompareDimension(field) && opts?.customBreakdowns) {
    return (
      opts.customBreakdowns?.find((dim) => dim.propertyName === field.propertyName)?.name ||
      field.name ||
      field.propertyName
    );
  }

  if (field) {
    return field.name || field.propertyName;
  }

  return 'Ad group';
};
