import { XMarkIcon } from '@heroicons/react/24/outline';
import React, { Dispatch, SetStateAction } from 'react';
import { Button, classNames } from '#/packages/ui';
import { ChartSwitcher } from '#/src/components/visualizations/Chart/ChartSwitcher';
import { SideScreen } from '#/src/components/visualizations/Chart/types';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import { ChartType } from '#/src/types/ChartType';

const titles = {
  [SideScreen.SETTINGS]: 'Style',
  [SideScreen.CHART]: 'Chart'
};

export const ChartLayoutSettings: React.FC<{
  view: SideScreen | null;
  setView: Dispatch<SetStateAction<SideScreen | null>>;
  settingsModel?: AdBreakdownChartSettingsModel;
  settingsComponent?: React.FC<{ settingsModel: AdBreakdownChartSettingsModel }>;
  selectedChartType?: ChartType;
  setChartType?: (chartType: ChartType) => void;
}> = (props) => {
  const {
    view,
    setView,
    settingsModel,
    settingsComponent: Settings,
    selectedChartType,
    setChartType
  } = props;

  return (
    <div
      className={classNames(
        'relative shrink-0 overflow-hidden transition-all bg-white border-neutral-2 rounded-b',
        view ? 'w-64' : 'w-0',
        view ? 'shadow-[-4px_0_8px_0_rgba(0,0,0,0.05)]' : null,
        view ? 'border-l border-b border-r' : null,
        'entering:animate-in entering:fade-in entering:slide-in-from-right',
        'exiting:animate-out exiting:fade-out exiting:slide-out-to-right'
      )}
    >
      <div className={'w-64 absolute inset-0 bg-gray-50 overflow-y-auto'}>
        <div className={'divide-y pb-4'}>
          <div className={'flex w-full justify-between items-center py-2 px-4'}>
            <h3 className={'text-sm font-semibold'}>{titles[view]}</h3>
            <Button
              type='button'
              className='-mr-2 rounded-md bg-white text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2'
              onClick={() => {
                setView(null);
              }}
            >
              <span className='sr-only'>Close</span>
              <XMarkIcon className='h-5 w-5' aria-hidden='true' />
            </Button>
          </div>
          <div className={'py-0 px-4'}>
            {view === 'settings' && Settings ? <Settings settingsModel={settingsModel} /> : null}
            {view === 'chart' ? (
              <ChartSwitcher value={selectedChartType} onChange={setChartType} />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};
