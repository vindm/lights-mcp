import React from 'react';
import { Breakdown } from '#/src/types/Breakdown';
import type { AdsAccount } from '#/src/types/Workspace';
import { BREAKDOWN_FIELDS } from '../constants';
import { FacebookPageControl } from './FacebookPageControl';
import { StringValueControl } from './StringValueControl';
import { MetricValueControl } from './MetricValueControl';

export const ValueControl: React.FC<{
  propertyName: string;
  adsAccountId?: AdsAccount['id'];
  value: any;
  onChange: (value: any) => void;
  className?: string;
}> = (props) => {
  const { propertyName, adsAccountId, ...rest } = props;

  if (propertyName === Breakdown.FACEBOOK_PAGE_ID) {
    return <FacebookPageControl adsAccountId={adsAccountId} {...rest} />;
  }

  if (BREAKDOWN_FIELDS.includes(propertyName as Breakdown)) {
    return <StringValueControl {...rest} />;
  }

  return <MetricValueControl propertyName={propertyName} adsAccountId={adsAccountId} {...rest} />;
};
