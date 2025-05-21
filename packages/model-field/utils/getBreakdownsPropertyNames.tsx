import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { Breakdown } from '#/packages/model-field/types/Breakdown';

export const getBreakdownsPropertyNames = (breakdowns?: (Breakdown | CustomDimension)[] | null) =>
  breakdowns?.map((breakdown) =>
    typeof breakdown === 'string' ? breakdown : breakdown?.propertyName
  ) || [];
