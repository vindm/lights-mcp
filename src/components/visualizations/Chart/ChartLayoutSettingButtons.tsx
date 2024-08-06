import { Cog8ToothIcon } from '@heroicons/react/24/solid';
import React, { Dispatch, SetStateAction } from 'react';
import { Button, Skeleton } from '#/packages/ui';
import { VIEWS_DECL } from '#/src/components/visualizations/Chart/ChartSwitcher';
import { SideScreen } from '#/src/components/visualizations/Chart/types';
import { ChartType } from '#/src/types/ChartType';

export const ChartLayoutSettingButtons: React.FC<{
  view: SideScreen | null;
  setView: Dispatch<SetStateAction<SideScreen | null>>;
  selectedChartType?: ChartType;
  withSettings?: boolean;
}> = (props) => {
  const { view, setView, selectedChartType, withSettings } = props;

  return (
    <div className={'flex items-center gap-x-2'} data-userflow-id={'change-vizualization'}>
      {withSettings ? (
        <Skeleton active={!selectedChartType}>
          <Button
            size={'sm'}
            color={'secondary'}
            weight={view === 'settings' ? 'solid' : 'outline'}
            isActive={view === 'settings'}
            icon={Cog8ToothIcon}
            onClick={() =>
              setView((prev) => (prev === SideScreen.SETTINGS ? null : SideScreen.SETTINGS))
            }
          />
        </Skeleton>
      ) : null}
      <Skeleton active={!selectedChartType}>
        <Button
          size={'sm'}
          color={'secondary'}
          weight={view === 'chart' ? 'solid' : 'outline'}
          isActive={view === 'chart'}
          icon={selectedChartType && VIEWS_DECL[selectedChartType]?.Icon}
          onClick={() => setView((prev) => (prev === SideScreen.CHART ? null : SideScreen.CHART))}
        >
          {selectedChartType ? VIEWS_DECL[selectedChartType]?.title : 'placeholder'}
        </Button>
      </Skeleton>
    </div>
  );
};
