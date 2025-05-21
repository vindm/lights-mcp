import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { firstLetterUp } from '#/packages/ui';
import { STRING_COMPARISON } from '#/src/components/filters/filter/enums';

export const buildCompareDimensionName = (dimension: Partial<CustomDimension>): string =>
  dimension.expressions
    ?.map((field) => field.groupName)
    .join(' vs. ')
    .replaceAll(`'`, '') || '';

export const buildCustomDimensionPropertyName = (name?: string) =>
  name ? `custom${firstLetterUp(name?.toLowerCase() || '').replace(/[^a-z0-9]/g, '')}` : '';

export const buildCompareDimensionDescription = (dimension: Partial<CustomDimension>): string =>
  'Compare ' + buildCompareDimensionName(dimension);

const replaceConditionEqualsWithIn = (
  condition: CustomDimension['expressions'][number]['rules'][number]['conditions'][number]
) =>
  condition.operator === STRING_COMPARISON.EQUALS
    ? {
        ...condition,
        operator: STRING_COMPARISON.IN,
        value: [condition.value]
      }
    : condition.operator === STRING_COMPARISON.NOT_EQUALS
      ? {
          ...condition,
          operator: STRING_COMPARISON.NOT_IN,
          value: [condition.value]
        }
      : condition;

export const replaceDimensionEqualsWithIn = (
  dimension?: Partial<CustomDimension>
): Partial<CustomDimension> | undefined =>
  dimension && {
    ...dimension,
    expressions: dimension.expressions?.filter(Boolean).map((expr) => ({
      ...expr,
      rules: expr?.rules
        ? expr.rules.map((rule) => ({
            ...rule,
            conditions:
              (rule.conditions
                ?.map(replaceConditionEqualsWithIn)
                .filter(
                  Boolean
                ) as CustomDimension['expressions'][number]['rules'][number]['conditions']) || []
          }))
        : []
    }))
  };
