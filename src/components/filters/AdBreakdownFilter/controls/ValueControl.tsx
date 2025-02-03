import React from 'react';
import { Controller, ControllerProps } from 'react-hook-form';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { NUMERIC_FORMATS } from '#/packages/model-field/utils/format/types';
import { useWorkspaceAdsAccount } from '#/packages/workspace/hooks/useWorkspaceAdsAccount';
import { NumericValueControl } from '#/src/components/filters/AdBreakdownFilter/controls/NumericValueControl';
import { PercentageValueController } from '#/src/components/filters/AdBreakdownFilter/controls/PercentageValueController';
import { FacebookPageControl } from './FacebookPageControl';
import { AutoCompleteStringValueControl, StringValueControl } from './StringValueControl';
import { STRING_COMPARISON } from '../enums';

export type ValueControllerProps = Omit<ControllerProps, 'render'> & {
  propertyName: string;
  adsAccountIds?: string[];
  contentItemId?: string;
  onOpenChange?: (isOpen: boolean) => void;
  operator: STRING_COMPARISON;
  'data-testid'?: string;
};

export const ValueController = (props: ValueControllerProps) => {
  const { propertyName, adsAccountIds, contentItemId, onOpenChange, operator, ...rest } = props;

  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);
  const currency = useWorkspaceAdsAccount(adsAccountIds)?.[0]?.currency;
  const field = modelFieldsMap?.get(propertyName);
  const format = field?.renderFormat as FieldRenderFormat;

  if (format === FieldRenderFormat.PERCENTAGE) {
    return <PercentageValueController format={format} currency={currency} {...rest} />;
  }

  const isAutoComplete = [
    STRING_COMPARISON.IN,
    STRING_COMPARISON.NOT_IN,
    STRING_COMPARISON.EQUALS,
    STRING_COMPARISON.NOT_EQUALS
  ].includes(operator);

  return (
    <Controller
      {...rest}
      render={({ field }) =>
        propertyName === Breakdown.FACEBOOK_PAGE_ID ? (
          <FacebookPageControl adsAccountIds={adsAccountIds} {...rest} {...field} />
        ) : NUMERIC_FORMATS.includes(format) ? (
          <NumericValueControl format={format} currency={currency} {...rest} {...field} />
        ) : isAutoComplete ? (
          <AutoCompleteStringValueControl
            data-testid={rest['data-testid']}
            reportId={contentItemId}
            adsAccountIds={adsAccountIds}
            propertyName={propertyName}
            onOpenChange={onOpenChange}
            operator={operator}
            {...field}
          />
        ) : (
          <StringValueControl data-testid={rest['data-testid']} {...field} />
        )
      }
    />
  );
};
