import React, { memo } from 'react';
import { TooltipBody, TooltipTitle } from '#/packages/ui/src/components/Tooltip/Tooltip';
import { Formula } from '#/src/components/Formula';

export interface MetricCardProps {
  name: string;
  fullName?: string;
  description?: string;
  formula?: string;
}

export const getMetricCardDataFromField = (field: {
  name: string;
  description?: string;
}): MetricCardProps | null => {
  const res = {
    name: field.name,
    description: field.description,
    fullName: '',
    formula: ''
  };

  const matched = /(.*?)(?:\(\s?(.*?)\s?\))?\s=\s(.*)/.exec(field.description || '');

  if (matched) {
    const [_, name, description, formula] = matched;

    res.description = description;
    res.fullName = field.name === name || field.name?.includes(name.trim()) ? '' : name;
    res.formula = formula;
  }

  return res;
};

export const MetricCard: React.FC<MetricCardProps> = memo((props) => {
  const { name, fullName, description, formula } = props;

  return (
    <div className={'flex flex-col gap-y-1 items-start !max-w-[240px]'}>
      <TooltipTitle className={'text-white'}>
        {name}
        {fullName ? ` (${fullName})` : null}
      </TooltipTitle>
      {description ? <TooltipBody>{description}</TooltipBody> : null}
      {formula ? (
        <div className={'mt-1 text-start'}>
          <span className={'text-[11px] text-secondary-300'}>Formula</span>
          <Formula>{formula}</Formula>
        </div>
      ) : null}
    </div>
  );
});
