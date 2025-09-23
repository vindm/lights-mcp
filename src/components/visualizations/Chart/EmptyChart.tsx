import React from 'react';
import { ErrorMessage, ErrorMessageProps } from '#/src/components/ErrorMessage';

export const NoColumnsSelected: React.FC<ErrorMessageProps> = (props) => (
  <ErrorMessage
    {...props}
    title={'No metrics selected'}
    message={'Add metrics to analyze your ads performance'}
  />
);

export const NoRowsSelected: React.FC<ErrorMessageProps> = (props) => (
  <ErrorMessage
    {...props}
    title={'No ad groups selected'}
    message={'Select rows in the table below to analyze your ads performance'}
  />
);

export const FilteredOut: React.FC<ErrorMessageProps> = (props) => (
  <ErrorMessage
    {...props}
    title={props.size === 'xs' ? 'No ads found' : 'No ads found for your search'}
    message={props.message || 'Try another search term'}
  />
);

export const AIDimensionNotEnoughData: React.FC<ErrorMessageProps> = (props) => (
  <ErrorMessage
    {...props}
    title={`Not enough data`}
    message={`There's not enough unique ads in this period to build this group`}
  />
);

export const Failed: React.FC<ErrorMessageProps> = (props) => <ErrorMessage {...props} />;
