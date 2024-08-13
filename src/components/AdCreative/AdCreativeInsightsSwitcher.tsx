import { LightBulbIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { ButtonGroup } from '#/packages/ui';
import { AdCreativeInsightType } from '#/src/components/AdCreative/enums';

const VIEWS = [AdCreativeInsightType.INSIGHTS, AdCreativeInsightType.SUGGESTIONS];

const VIEWS_DECL = {
  [AdCreativeInsightType.INSIGHTS]: {
    label: 'Insights'
  },
  [AdCreativeInsightType.SUGGESTIONS]: {
    label: 'AI Suggestions',
    Icon: LightBulbIcon
  }
};

export const AdCreativeInsightsSwitcher: React.FC<{
  value: AdCreativeInsightType;
  onChange: (value: AdCreativeInsightType) => void;
}> = (props) => {
  const { value, onChange } = props;

  const options = VIEWS.map((view) => {
    const typeView = VIEWS_DECL[view];
    const label = typeView.label;
    const Icon = 'Icon' in typeView ? typeView.Icon : undefined;

    return { id: view, Icon, label };
  });

  return (
    <ButtonGroup
      options={options}
      value={value}
      onChange={(value: string) => onChange(value as AdCreativeInsightType)}
    />
  );
};
