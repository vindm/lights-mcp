import React, { memo, useMemo } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { InlineDimensionForm } from '#/packages/custom-dimension/components/InlineForm/InlineDimensionForm';
import { useCustomBreakdownQuery } from '#/packages/custom-dimension/queries/useCustomDimensionsQuery';
import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';

type DimensionFormProps = {
  contentItemId: string;
  withSuggestions?: boolean;
  adsAccounts: AdsAccount[];
  convertToCurrency?: string;
  suggestedDimensions?: Partial<CustomDimension>[];
  customDimension?: Partial<CustomDimension>;
  onCustomBreakdownSubmit: (value: Partial<CustomDimension>) => void | Promise<void>;
  onCustomDimensionSubmit: (value: Partial<CustomDimension>) => void | Promise<void>;
  onDimensionSubmit: (value: CustomDimension) => void | Promise<void>;
  onClose: () => void;
};

export const DimensionForm = memo<DimensionFormProps>((props) => {
  const {
    withSuggestions,
    customDimension,
    adsAccounts,
    convertToCurrency,
    contentItemId,
    columns,
    suggestionsWasShown,
    setSuggestionsWasShown,
    onCustomBreakdownSubmit,
    onCustomDimensionSubmit,
    onDimensionSubmit,
    onClose
  } = props;

  const { data: customBreakdowns } = useCustomBreakdownQuery();

  const invalidNames = useMemo(
    () => customBreakdowns?.map((dimension) => dimension.name.toLowerCase().trim()),
    [customBreakdowns]
  );

  return (
    <div
      data-userflow-id={'dimension-form'}
      className={'p-2 bg-neutral-50 border border-neutral-50 rounded overflow-hidden'}
    >
      <InlineDimensionForm
        value={customDimension}
        withSuggestions={withSuggestions}
        adsAccounts={adsAccounts}
        convertToCurrency={convertToCurrency}
        contentItemId={contentItemId}
        invalidNames={invalidNames}
        columns={columns}
        onClose={onClose}
        onSubmit={customDimension?.id ? onCustomDimensionSubmit : onCustomBreakdownSubmit}
        onDimensionSubmit={onDimensionSubmit}
        suggestionsWasShown={suggestionsWasShown}
        setSuggestionsWasShown={setSuggestionsWasShown}
      />
    </div>
  );
});
