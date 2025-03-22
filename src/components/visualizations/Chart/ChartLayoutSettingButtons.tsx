import { ChevronRightIcon } from '@heroicons/react/20/solid';
import { AdjustmentsHorizontalIcon } from '@heroicons/react/24/solid';
import React, { Dispatch, SetStateAction, memo } from 'react';
import { Button, Skeleton, classNames } from '#/packages/ui';
import { VIEWS_DECL } from '#/src/components/visualizations/Chart/ChartSwitcher';
import { SideScreen } from '#/src/components/visualizations/Chart/types';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { SortBy } from './settings/SortBy';

export const ChartLayoutSettingButtons: React.FC<{
  view: SideScreen | null;
  setView: Dispatch<SetStateAction<SideScreen | null>>;
  selectedChartType?: ChartType;
  withSettings?: boolean;
  model: AdBreakdownModel;
}> = memo((props) => {
  const { view, setView, selectedChartType, withSettings, model } = props;

  return (
    <div className={'flex items-center gap-x-2'} data-userflow-id={'change-vizualization'}>
      <Skeleton active={!selectedChartType}>
        <SortBy model={model} />
      </Skeleton>
      {withSettings ? (
        <Skeleton active={!selectedChartType}>
          <Button
            size={'sm'}
            color={'white'}
            weight={view === 'settings' ? 'solid' : 'outline'}
            isActive={view === 'settings'}
            icon={AdjustmentsHorizontalIcon}
            tip={'Chart settings'}
            onClick={() =>
              setView((prev) => (prev === SideScreen.SETTINGS ? null : SideScreen.SETTINGS))
            }
            className={view !== 'settings' ? 'bg-white' : ''}
          />
        </Skeleton>
      ) : null}
      <Skeleton active={!selectedChartType}>
        <Button
          size={'sm'}
          color={'white'}
          weight={view === 'chart' ? 'solid' : 'outline'}
          isActive={view === 'chart'}
          tip={'Chart style'}
          icon={selectedChartType && VIEWS_DECL[selectedChartType]?.Icon}
          onClick={() => setView((prev) => (prev === SideScreen.CHART ? null : SideScreen.CHART))}
          className={view !== 'chart' ? 'bg-white' : ''}
          data-testid={'change-chart-style-button'}
        >
          {selectedChartType ? VIEWS_DECL[selectedChartType]?.title : 'placeholder'}

          <ChevronRightIcon
            className={classNames(
              'w-4 h-4 text-inherit -mx-0.5 transition-all',
              view === 'chart' ? '-rotate-90' : 'rotate-90'
            )}
          />
        </Button>
      </Skeleton>
    </div>
  );
});
