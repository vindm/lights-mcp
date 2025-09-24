import { Squares2X2Icon, TableCellsIcon } from '@heroicons/react/24/outline';
import { AdjustmentsHorizontalIcon } from '@heroicons/react/24/solid';
import React, { Dispatch, SetStateAction, memo } from 'react';
import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import { AdBreakdownModel, TimeBucket } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { Button, DropdownButton, Select, Skeleton } from '#/packages/ui';
import { VIEWS_DECL } from '#/src/components/visualizations/Chart/ChartSwitcher';
import { SideScreen } from '#/src/components/visualizations/Chart/types';
import { SortBy } from './settings/SortBy';
import { TimeBucketSelect } from '../LineChart/TimeBucketSelect';

export const ChartLayoutSettingButtons: React.FC<{
  view: SideScreen | null;
  setView: Dispatch<SetStateAction<SideScreen | null>>;
  selectedChartType?: ChartType;
  withSettings?: boolean;
  isModelFieldsLoading?: boolean;
  model: AdBreakdownModel;
  timeBucket?: TimeBucket | null;
}> = memo((props) => {
  const {
    view,
    setView,
    selectedChartType,
    withSettings,
    model,
    isModelFieldsLoading,
    timeBucket
  } = props;

  const isCategorization = model.reportType === ContentItemType.CATEGORIZATION_REPORT;

  return (
    <div className={'flex items-center gap-x-2'} data-userflow-id={'change-vizualization'}>
      {selectedChartType === ChartType.LINE || selectedChartType === ChartType.LINE_STACKED ? (
        <TimeBucketSelect value={timeBucket} onChange={model.setTimeBucket} />
      ) : null}
      <Skeleton active={!selectedChartType || isModelFieldsLoading}>
        <SortBy model={model} />
      </Skeleton>
      {withSettings &&
      !(isCategorization && model.modelData.config.selectedVisualization === ChartType.TABLE) ? (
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
        {isCategorization ? (
          <Select
            color={'white'}
            weight={'outline'}
            withChevron
            options={[
              {
                id: ChartType.TABLE,
                label: 'Table',
                value: ChartType.TABLE,
                icon: TableCellsIcon
              },
              {
                id: ChartType.GALLERY,
                label: 'Gallery',
                value: ChartType.GALLERY,
                icon: Squares2X2Icon
              }
            ]}
            onChange={(value) => model.setChartType(value as ChartType)}
            value={model.modelData.config.selectedVisualization}
          />
        ) : (
          <DropdownButton
            size={'sm'}
            color={'white'}
            weight={view === 'chart' ? 'solid' : 'outline'}
            isOpen={view === 'chart'}
            tip={'Chart style'}
            icon={selectedChartType && VIEWS_DECL[selectedChartType]?.Icon}
            onClick={() => setView((prev) => (prev === SideScreen.CHART ? null : SideScreen.CHART))}
            data-testid={'change-chart-style-button'}
            withChevron
          >
            {selectedChartType ? VIEWS_DECL[selectedChartType]?.title : 'placeholder'}
          </DropdownButton>
        )}
      </Skeleton>
    </div>
  );
});
