import React, { useMemo } from 'react';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { platformOptions } from '#/src/constants/PlatformOptions';
import MenuFilter from '#/src/components/filters/MenuFilter';
import DateRangeFilter from '#/src/components/filters/DateRangeFilter';
import AdBreakdownFilterButton from '#/src/components/filters/AdBreakdownFilterButton';
import { AdBreakdownModel } from '#/src/hooks/AdBreakdownModel';
import { MeasurementOption } from '#/src/api/datamodel';
import { AdsAccount } from '#/src/types/Workspace';

const breakdownOptions = [
  { label: 'Ad name', value: 'adName' },
  { label: 'Adset name', value: 'adsetName' },
  { label: 'Campaign name', value: 'campaignName' },
  { label: 'Video', value: 'videoAsset' },
  { label: 'Image', value: 'imageAsset' },
  { label: 'Copy', value: 'body' },
  { label: 'Headline', value: 'title' },
  { label: 'Landing page', value: 'landingPage' }
];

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
