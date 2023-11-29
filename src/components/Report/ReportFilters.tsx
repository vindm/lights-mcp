import React from 'react';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { platformOptions } from '#/src/constants/PlatformOptions';
import MenuFilter from '#/src/components/filters/MenuFilter';
import DateRangeFilter from '#/src/components/filters/DateRangeFilter';
import AdBreakdownFilterButton from '#/src/components/AdBreakdownFilterButton';
import { AdBreakdownModel } from '#/src/hooks/AdBreakdownModel';
import { MeasurementOption, ModelFields } from '#/src/api/datamodel';
import classNames from 'classnames';
import { MetricsDropdown } from '#/src/components/metrics/MetricsDropdown';
import { DropdownLabel } from '#/src/components/Dropdown';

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
  disabled?: boolean;
}> = (props) => {
  const { model, disabled } = props;
  const modelValue = model.modelData;

  const [workspace] = useWorkspace();
  const accountOptions =
    workspace?.adsAccount.map((a) => {
      const platform = platformOptions.find((v) => v.value == a.type);

      return { value: a.id, label: `${a.adsAccountName}`, imgSrc: platform!.imgSrc };
    }) || [];

  return (
    <div className='flex grow flex-wrap items-start gap-2'>
      <MenuFilter
        size={'xs'}
        value={modelValue.adsAccountId}
        options={accountOptions}
        disabled={disabled}
        onChange={model.setAdsAccountId}
      />
      <DateRangeFilter
        size={'xs'}
        value={modelValue.period}
        disabled={disabled}
        onChange={model.setPeriod}
      />
      <MenuFilter
        size={'xs'}
        label='Break down by'
        value={modelValue.breakdown}
        options={breakdownOptions || []}
        disabled={disabled}
        onChange={model.setBreakdown}
      />
      <AdBreakdownFilterButton
        size={'xs'}
        value={modelValue.filters}
        disabled={disabled}
        onChange={model.setFilters}
      />
    </div>
  );
};
