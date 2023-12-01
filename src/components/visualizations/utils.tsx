import React from 'react';
import { NumericFormat } from 'react-number-format';

export const lineColor = 'rgb(239, 236, 227)';
export const labelColor = 'rgb(75, 85, 99)';

export const COLORS = [
  '#FB523D',
  '#FB73BB',
  '#78DDE4',
  '#89CE75',
  '#FED700',
  '#FF7900',
  '#FF9494',
  '#367323'
  // '#76C5E7'
];

export const formatBreakdownLabel = (breakdown: string, label: string) =>
  breakdown === 'landingPage' ? formatURLLabel(label) : label;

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
