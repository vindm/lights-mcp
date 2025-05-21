import React, { Dispatch, SetStateAction, memo } from 'react';
import { AdBreakdownChartSettingsModel } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { classNames } from '#/packages/ui';
import { ChartSwitcher } from '#/src/components/visualizations/Chart/ChartSwitcher';
import { SideScreen } from '#/src/components/visualizations/Chart/types';
import { ColorScale } from '#/src/components/visualizations/utils';

const titles = {
  [SideScreen.SETTINGS]: 'Chart settings',
  [SideScreen.CHART]: 'Chart style'
};

export const ChartLayoutSettings: React.FC<{
  view: SideScreen | null;
  columnColorScale?: ColorScale;
  rowColorScale?: ColorScale;
  setView: Dispatch<SetStateAction<SideScreen | null>>;
  settingsModel?: AdBreakdownChartSettingsModel;
  settingsComponent?: React.FC<{ settingsModel: AdBreakdownChartSettingsModel }>;
  selectedChartType?: ChartType;
  setChartType?: (chartType: ChartType) => void;
}> = memo((props) => {
  const {
    view,
    setView,
    columnColorScale,
    rowColorScale,
    settingsModel,
    settingsComponent: Settings,
    selectedChartType,
    setChartType
  } = props;

  return (
    <div
      className={classNames(
        'absolute z-50 right-0 shrink-0 overflow-hidden transition-all bg-white border-neutral-200 rounded-b',
        view
          ? 'w-64 h-full border-l border-b border-r shadow-[-4px_0_8px_0_rgba(0,0,0,0.05)]'
          : 'w-0',
        'entering:animate-in entering:fade-in entering:slide-in-from-right',
        'exiting:animate-out exiting:fade-out exiting:slide-out-to-right'
      )}
    >
      <div className={'w-64 absolute inset-0 bg-gray-50 overflow-y-auto scrollbar'}>
        <div className={'divide-y pb-4'}>
          <div className={'flex w-full justify-between items-center py-4 px-4'}>
            <h3 className={'text-sm font-medium'}>{titles[view]}</h3>
          </div>
          <div className={'py-0 px-4'}>
            {view === 'settings' && Settings ? (
              <Settings
                settingsModel={settingsModel}
                rowColorScale={rowColorScale}
                columnColorScale={columnColorScale}
              />
            ) : null}
            {view === 'chart' ? (
              <ChartSwitcher value={selectedChartType} onChange={setChartType} />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
});
