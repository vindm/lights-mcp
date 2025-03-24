import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { CustomDimension } from '#/src/types/CustomDimension';

export const getBreakdownsPropertyNames = (breakdowns?: (Breakdown | CustomDimension)[] | null) =>
  breakdowns?.map((breakdown) =>
    typeof breakdown === 'string' ? breakdown : breakdown?.propertyName
  ) || [];
