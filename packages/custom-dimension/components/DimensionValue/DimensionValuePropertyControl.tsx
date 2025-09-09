import React from 'react';
import { Breakdown } from '#/packages/model-field';
import { Dropdown, DropdownMenu } from '#/packages/ui';

const allowedBreakdowns = {
  [Breakdown.AD_NAME]: 'Ad name',
  [Breakdown.ADSET_NAME]: 'Adset name',
  [Breakdown.CAMPAIGN_NAME]: 'Campaign name',
  [Breakdown.LANDING_PAGE]: 'Landing page',
  [Breakdown.AD_ACCOUNT_ID]: 'Account'
};

export const DimensionValuePropertyControl = ({
  value,
  onChange
}: {
  value: string;
  onChange: (value: string) => void;
}) => {
  return (
    <Dropdown
      withChevron
      size={'xs'}
      color={'white'}
      weight={'outline'}
      width={'350px'}
      containerClassName={'w-auto flex flex-1 basis-1/6 truncate'}
      buttonClassName={'w-full'}
      wFull
      label={allowedBreakdowns[value as keyof typeof allowedBreakdowns]}
    >
      <DropdownMenu
        items={Object.entries(allowedBreakdowns).map(([key, label]) => ({
          label,
          id: key
        }))}
        collapseMode={'single'}
        selectionMode={'single'}
        onAction={(key) => onChange(key as Breakdown)}
      />
    </Dropdown>
  );
};
