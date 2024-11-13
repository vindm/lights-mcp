import React from 'react';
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

  // Remove any parentheses and their contents from the name
  const sanitizeFieldName = (name?: string): string => {
    return name?.replace(/\s*\(.*?\)\s*/g, '').trim() || '';
  };

  res.name = sanitizeFieldName(field.name);

  if (matched) {
    const [_, name, description, formula] = matched;

    res.description = description;
    res.fullName = field.name === name ? '' : name;
    res.formula = formula;
  }

  return res;
};

export const MetricCard: React.FC<MetricCardProps> = (props) => {
  const { name, fullName, description, formula } = props;

  return (
    <div className={'flex flex-col gap-y-1 items-start'}>
      <TooltipTitle className={'text-white text-sm font-medium'}>
        {name}
        {fullName ? ` (${fullName})` : null}
      </TooltipTitle>
      {description ? <TooltipBody className={'text-xs'}>{description}</TooltipBody> : null}
      {formula ? (
        <div className={'mt-1 text-start'}>
          <span className={'text-xs text-secondary-300'}>Formula</span>
          <Formula>{formula}</Formula>
        </div>
      ) : null}
    </div>
  );
};
