import React from 'react';
import { AdCreativeInsightType } from '#/packages/ad-creative/types/enums';
import { ButtonGroup } from '#/packages/ui';
import { AISparkIcon } from '#/packages/ui/src/icons/AISparkIcon';

const VIEWS = [AdCreativeInsightType.INSIGHTS, AdCreativeInsightType.SUGGESTIONS];

const VIEWS_DECL = {
  [AdCreativeInsightType.INSIGHTS]: {
    label: 'Insights'
  },
  [AdCreativeInsightType.SUGGESTIONS]: {
    label: 'Ask AI',
    Icon: AISparkIcon,
    testId: 'ad-creative-insights-switcher-ask-ai'
  }
};

export const AdCreativeInsightsSwitcher: React.FC<{
  value: AdCreativeInsightType;
  onChange: (value: AdCreativeInsightType) => void;
}> = (props) => {
  const { value, onChange } = props;
  const withAICopilot = true;

  let options = VIEWS.map((view) => {
    const typeView = VIEWS_DECL[view];
    const label = typeView.label;
    const Icon = 'Icon' in typeView ? typeView.Icon : undefined;
    const testId = 'testId' in typeView ? typeView.testId : undefined;

    return { id: view, Icon, label, testId };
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
