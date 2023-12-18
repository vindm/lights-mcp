import React, { useMemo } from 'react';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { MeasurementOption } from '#/src/api/datamodel';
import { AdBreakdownModel } from '#/src/hooks/AdBreakdownModel';
import { platformOptions } from '#/src/constants/PlatformOptions';
import { breakdownLabels } from '#/src/constants/BreakdownLabels';
import { AdsAccount } from '#/src/types/Workspace';
import { Breakdown } from '#/src/types/Breakdown';
import MenuFilter, { MenuFilterOption } from '#/src/components/filters/MenuFilter';
import DateRangeFilter from '#/src/components/filters/DateRangeFilter';
import AdBreakdownFilterButton from '#/src/components/filters/AdBreakdownFilterButton';

const breakdownOptions: MenuFilterOption[] = [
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
      <MenuFilter
        size={'xs'}
        value={modelValue.adsAccountId}
        options={accountOptions}
        buttonProps={{ isStatic: Boolean(disabled) }}
        onChange={model.setAdsAccountId}
      />
      <DateRangeFilter
        size={'xs'}
        value={modelValue.period}
        buttonProps={{ isStatic: Boolean(disabled) }}
        onChange={model.setPeriod}
      />
      <MenuFilter
        size={'xs'}
        label='Break down by'
        value={modelValue.breakdown}
        options={breakdownOptions || []}
        buttonProps={{ isStatic: Boolean(disabled) }}
        onChange={model.setBreakdown}
      />
      {disabled ? null : (
        <AdBreakdownFilterButton
          modelValue={modelValue}
          size={'xs'}
          value={modelValue.filters}
          disabled={disabled}
          onChange={model.setFilters}
        />
      )}
    </div>
  );
};
