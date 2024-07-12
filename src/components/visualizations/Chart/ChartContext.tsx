import React, { createContext } from 'react';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import { AdsAccount } from '#/src/types/AdsAccount';
import { ChartType } from '#/src/types/ChartType';
import { ModelField } from '#/src/types/ModelField';

export const ChartContext = createContext<{
  disableToolTip: boolean;
  setDisableToolTip: React.Dispatch<React.SetStateAction<boolean>>;
  selectedChartType?: ChartType;
  adsAccount?: AdsAccount;
  modelFields?: ModelField[];
  modelFieldsMap?: ModelFieldsMap;
}>({
  selectedChartType: ChartType.BAR,
  adsAccount: undefined,
  modelFields: undefined,
  modelFieldsMap: undefined,
  disableToolTip: true,
  setDisableToolTip: () => {
    console.log('setDisableToolTip');
  }
});
