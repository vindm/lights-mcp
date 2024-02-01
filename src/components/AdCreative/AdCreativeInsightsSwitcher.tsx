import React from 'react';
import { ButtonGroup } from '#/packages/ui';
import { AdCreativeInsightType } from '#/src/components/AdCreative/enums';
import { LightBulbIcon } from '@heroicons/react/24/outline';

const VIEWS = [
  AdCreativeInsightType.INSIGHTS,
  AdCreativeInsightType.BRIEF,
  AdCreativeInsightType.SUGGESTIONS
];

const VIEWS_DECL = {
  [AdCreativeInsightType.INSIGHTS]: {
    // title: 'Insights',
    label: 'Insights'
    // Icon: ChartBarIcon
  },
  [AdCreativeInsightType.BRIEF]: {
    // title: 'Brief',
    label: 'Description'
    // Icon: ArrowTrendingUpIcon
  },
  [AdCreativeInsightType.SUGGESTIONS]: {
    // title: 'Brief',
    label: 'AI Suggestions',
    Icon: LightBulbIcon
  }
};

export const AdCreativeInsightsSwitcher: React.FC<{
  value: AdCreativeInsightType;
  onChange: (value: AdCreativeInsightType) => void;
}> = (props) => {
  const { value, onChange } = props;

  const options = VIEWS.map((view, i) => {
    const { Icon, title, label } = VIEWS_DECL[view];

    return { id: view, Icon, title, label };
  });

  return <ButtonGroup options={options} value={value} onChange={onChange} />;
};
