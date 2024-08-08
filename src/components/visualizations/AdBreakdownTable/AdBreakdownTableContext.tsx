import React from 'react';
import { AdsAccount } from '#/src/types/AdsAccount';

export const AdBreakdownTableContext = React.createContext<{
  currency: AdsAccount['currency'];
}>({
  currency: 'USD'
});
