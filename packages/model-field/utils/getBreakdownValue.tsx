import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { CustomDimension } from '#/src/types/CustomDimension';

export const getBreakdownValue = (
  datum: Record<string, any>,
  breakdown: Breakdown | CustomDimension
) => {
  return typeof breakdown === 'string' ? datum[breakdown] : datum[breakdown.propertyName];
};
