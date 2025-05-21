import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { Breakdown } from '#/packages/model-field/types/Breakdown';

export const getBreakdownValue = (
  datum: Record<string, any>,
  breakdown: Breakdown | CustomDimension
) => {
  return typeof breakdown === 'string' ? datum[breakdown] : datum[breakdown.propertyName];
};
