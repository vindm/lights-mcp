import React from 'react';
import { ModelFields } from '#/src/api/datamodel';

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
    res.fullName = field.name === name ? '' : name;
    res.formula = formula;
  }

  return res;
};

export const MetricCard: React.FC<MetricCardProps> = (props) => {
  const { name, fullName, description, formula } = props;

  return (
    <div className={'flex flex-col gap-y-1'}>
      <span className={'text-white text-sm font-semibold'}>
        {name}
        {fullName ? ` (${fullName})` : null}
      </span>
      {description ? <p className={'text-xs'}> {description}</p> : null}
      {formula ? (
        <div className={'mt-1'}>
          <span className={'text-xs text-secondary-3'}>Formula</span>
          <div
            className={
              'block bg-accent-10/[.05] rounded border border-accent-10/20 px-1.5 py-1 mt-1'
            }
          >
            <span className={'font-mono text-xs text-accent-10/90'}>{formula}</span>
          </div>
        </div>
      ) : null}
    </div>
  );
};
