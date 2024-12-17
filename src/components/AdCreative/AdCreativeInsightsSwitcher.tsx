import { SparklesIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { useFlagWithAnalytics } from '#/packages/analytics';
import { ButtonGroup } from '#/packages/ui';
import { AdCreativeInsightType } from '#/src/components/AdCreative/enums';

const VIEWS = [AdCreativeInsightType.INSIGHTS, AdCreativeInsightType.SUGGESTIONS];

const VIEWS_DECL = {
  [AdCreativeInsightType.INSIGHTS]: {
    label: 'Insights'
  },
  [AdCreativeInsightType.SUGGESTIONS]: {
    label: 'AI Copilot',
    Icon: SparklesIcon
  }
};

export const AdCreativeInsightsSwitcher: React.FC<{
  value: AdCreativeInsightType;
  onChange: (value: AdCreativeInsightType) => void;
}> = (props) => {
  const { value, onChange } = props;
  const withAICopilot = useFlagWithAnalytics('superads.aicopilot.enabled');

  let options = VIEWS.map((view) => {
    const typeView = VIEWS_DECL[view];
    const label = typeView.label;
    const Icon = 'Icon' in typeView ? typeView.Icon : undefined;

    return { id: view, Icon, label };
  });

  if (!withAICopilot) {
    options = options.filter((option) => option.id !== AdCreativeInsightType.SUGGESTIONS);
  }

  return (
    <ButtonGroup
      options={options}
      value={value}
      onChange={(value: string) => onChange(value as AdCreativeInsightType)}
    />
  );
};
