import React from 'react';
import { NumericFormat } from 'react-number-format';
import { Breakdown } from '#/src/types/Breakdown';

export const axisLineClassName = 'stroke-neutral-2';
export const tickLineClassName = 'stroke-neutral-2';
export const tickLabelClassName = 'fill-gray-600 text-[10px] font-sans';

export const placeholderColorScale = () => 'black/10';

export const formatBreakdownLabel = (breakdown: string, label: string) =>
  breakdown === Breakdown.LANDING_PAGE ? formatURLLabel(label) : label;

export const formatURLLabel = (label: string) =>
  (label || '').replace(/^(https?:\/\/)?(www.?)?/, '');

export const formatValue = (value?: any, format?: string) => {
  if (value !== null) {
    if (format === 'IMAGE') {
      return <img src={value} className='w-12 h-12 inline-block max-w-none rounded-md' />;
    }
    if (format == 'URL') {
      return formatURLLabel(value);
    }
  }

  if (format === 'USD') {
    return (
      <NumericFormat
        displayType='text'
        prefix={'$'}
        value={Math.round(value)}
        thousandsGroupStyle='thousand'
        thousandSeparator=','
      />
    );
  }
  if (format === 'PERCENTAGE') {
    return (
      <NumericFormat
        displayType='text'
        value={Math.round(value)}
        suffix={'%'}
        thousandsGroupStyle='thousand'
        thousandSeparator=','
      />
    );
  }
  if (format === 'NUMBER') {
    return (
      <NumericFormat
        displayType='text'
        value={Math.round(value)}
        thousandsGroupStyle='thousand'
        thousandSeparator=','
      />
    );
  }

  return value || 'None';
};
