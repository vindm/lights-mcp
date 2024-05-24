import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import { Breakdown } from '#/src/types/Breakdown';
import { ModelField, ModelFieldType } from '#/src/types/ModelField';

export const useBreakdownLabel = (props: { breakdown: string; adsAccountId: string }) => {
  const { breakdown, adsAccountId } = props;

  const { data: modelFields } = useModelFieldsQuery(adsAccountId);
  const field = modelFields?.find((field) => field.propertyName === breakdown);

  const label = getFieldLabel(field);

  return label;
};

export const getFieldLabel = (field?: ModelField) =>
  field?.fieldType === ModelFieldType.DIMENSION
    ? breakdownLabels[field.propertyName] || field.name.toLowerCase()
    : 'group';

export const breakdownLabels: Record<string, string> = {
  [Breakdown.AD_ID]: 'ad',
  [Breakdown.AD_NAME]: 'ad',
  [Breakdown.ADSET_NAME]: 'adset',
  [Breakdown.CAMPAIGN_NAME]: 'campaign'
};
