import React from 'react';
import { AdAccountListItemContent } from '#/src/components/AdAccountList/AdAccountListItem';

export const AdAccountListLoader = () => (
  <div className={'flex flex-col gap-y-2'}>
    <AdAccountListItemContent />
    <AdAccountListItemContent />
  </div>
);
