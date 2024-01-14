import React, { useMemo } from 'react';
import { Select, SelectProps } from '#/packages/ui';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { MeasurementOption } from '#/src/api/datamodel';
import { AdBreakdownModel } from '#/src/hooks/AdBreakdownModel';
import { platformOptions } from '#/src/constants/PlatformOptions';
import { breakdownLabels } from '#/src/constants/BreakdownLabels';
import { AdsAccount } from '#/src/types/Workspace';
import { Breakdown } from '#/src/types/Breakdown';
import DateRangeFilter from '#/src/components/filters/DateRangeFilter';
import AdBreakdownFilterButton from '#/src/components/filters/AdBreakdownFilterButton';

const breakdownOptions: SelectProps['options'] = [
  {
    value: Breakdown.AD_NAME,
    tooltip: 'Group together ads with identical names or post IDs.'
  },
  {
    value: Breakdown.ADSET_NAME,
    tooltip: 'Group together ads with identical Adset names.'
  },
  {
    value: Breakdown.CAMPAIGN_NAME,
    tooltip: 'Group together ads with identical Campaign names.'
  },
  {
    value: Breakdown.VIDEO_ASSET,
    tooltip: 'Group together results from ads with current identical videos.'
  },
  {
    value: Breakdown.IMAGE_ASSET,
    tooltip: 'Group together results from ads with current identical images.'
  },
  {
    value: Breakdown.COPY,
    tooltip: 'Group together results from ads with current identical copy.'
  },
  {
    value: Breakdown.HEADLINE,
    tooltip: 'Group together results from ads with current identical headlines.'
  },
  {
    value: Breakdown.LANDING_PAGE,
    tooltip: 'Group together results from ads that lead to current identical landing pages.'
  }
].map((option) => ({
  ...option,
  label: breakdownLabels[option.value as Breakdown]
}));

export const ReportFilters: React.FC<{
  model: AdBreakdownModel;
  measurementOptions?: MeasurementOption[];
  adAccounts?: AdsAccount[];
  disabled?: boolean;
}> = (props) => {
  const { model, disabled } = props;
  const modelValue = model.modelData;

  const [workspace] = useWorkspace();

  const accountOptions = useMemo(() => {
    const adAccounts = props.adAccounts || workspace?.adsAccount || [];

    return (
      adAccounts.map((a) => {
        const platform = platformOptions.find((v) => v.value == a.type);
        return { value: a.id, label: `${a.adsAccountName}`, imgSrc: platform!.imgSrc };
      }) || []
    );
  }, [props.adAccounts, workspace]);

  return (
    <div className='flex grow flex-wrap items-start gap-2'>
      <Select
        size={'sm'}
        value={modelValue.adsAccountId}
        options={accountOptions}
        buttonProps={{ isStatic: Boolean(disabled) }}
        onChange={(accountId) => model.setAdsAccountId(accountId as string)}
      />
      <DateRangeFilter
        size={'sm'}
        value={modelValue.period}
        buttonProps={{ isStatic: Boolean(disabled) }}
        onChange={model.setPeriod}
      />
      <Select
        size={'sm'}
        label='Group by'
        value={modelValue.breakdown}
        options={breakdownOptions || []}
        buttonProps={{ isStatic: Boolean(disabled) }}
        onChange={(breakdown) => model.setBreakdown(breakdown as string)}
      />
      {disabled ? null : (
        <AdBreakdownFilterButton
          modelValue={modelValue}
          size={'sm'}
          value={modelValue.filters}
          disabled={disabled}
          onChange={model.setFilters}
        />
      )}
    </div>
  );
};
