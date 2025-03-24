import { isCompareDimension } from '#/packages/model-field';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelField } from '#/packages/model-field/types/ModelField';
import { CustomDimension } from '#/src/types/CustomDimension';

export const getGroupingLabel = (
  field?: ModelField,
  opts?: { customBreakdowns?: CustomDimension[] }
): string => {
  if (
    [Breakdown.AD_ACCOUNT_ID, Breakdown.AD_ACCOUNT_NAME].includes(field?.propertyName as Breakdown)
  ) {
    return 'account name';
  }

  if (field && isCompareDimension(field) && opts?.customBreakdowns) {
    return (
      opts.customBreakdowns
        ?.find((dim) => dim.propertyName === field.propertyName)
        ?.expressions.map((expression) => expression.groupName)
        .join(' vs. ') ||
      field.name ||
      field.propertyName
    );
  }

  if (field) {
    return field.name || field.propertyName;
  }

  return 'ad group';
};
