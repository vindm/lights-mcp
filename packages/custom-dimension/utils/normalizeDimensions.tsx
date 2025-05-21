import {
  CustomDimension,
  CustomDimensionType
} from '#/packages/custom-dimension/types/CustomDimension';

export const normalizeDimensions = (data: CustomDimension[]) =>
  data.map((item) => ({
    ...item,
    expressions:
      item.breakdownType === CustomDimensionType.GROUP_EXPRESSION
        ? item.expressions.map((expression) => ({
            ...expression,
            rules: expression.rules.map((rule) => ({
              ...rule,
              adAccountIds: rule.adAccountIds || [rule.adAccountId].filter(Boolean)
            }))
          }))
        : item.expressions.map((expression) => ({
            ...expression,
            rule: {
              ...expression.rule,
              adAccountIds:
                expression.rule.adAccountIds || [expression.rule.adAccountId].filter(Boolean)
            }
          }))
  }));
