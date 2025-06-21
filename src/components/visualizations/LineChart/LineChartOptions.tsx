import { PlusIcon } from '@heroicons/react/20/solid';
import React from 'react';
import { ModelFieldsMap } from '#/packages/model-field';
import { Button } from '#/packages/ui';
import { LineChartMeasurementSelect } from './LineChartMeasurementSelect';
import { MetricsDropdownOption } from '../../metrics/MetricsDropdown';
import { MeasurementsSelect } from '../BarChart/MeasurementsSelect';
import { ChartProps } from '../Chart/types';

interface LineChartOptionsProps {
  selectedColumns?: ChartProps['selectedColumns'];
  setSelectedColumns: ChartProps['setSelectedColumns'];
  measurementOptions?: MetricsDropdownOption[];
  publicMode?: boolean;
  modelFieldsMap?: ModelFieldsMap;
  columnColorScale?: (key: string) => string;
  multipleLineMetricsMode: boolean;
}

export const LineChartOptions: React.FC<LineChartOptionsProps> = ({
  selectedColumns,
  setSelectedColumns,
  measurementOptions,
  publicMode,
  modelFieldsMap,
  columnColorScale,
  multipleLineMetricsMode
}) => {
  if (multipleLineMetricsMode) {
    return (
      <div className={'flex flex-1 items-center justify-start gap-x-2'}>
        <LineChartMeasurementSelect
          selectedColumns={selectedColumns}
          setSelectedColumns={setSelectedColumns}
          options={measurementOptions}
          disabled={publicMode}
        />

        <Button
          icon={PlusIcon}
          isDisabled
          color={'white'}
          weight={'ghost'}
          className={'bg-transparent cursor-pointer'}
          tip={
            <span>
              To add multiple metrics select only one item.
              <br />
              <br />
              {/* eslint-disable-next-line no-irregular-whitespace */}
              {`To do that either add a filter, change your Group By option or select one item in the table and click ••• → 'Show only this item'`}
            </span>
          }
          tipProps={{
            place: 'bottom',
            positionStrategy: 'fixed',
            className: '!max-w-[240px]'
          }}
        >
          Add metric
        </Button>
      </div>
    );
  }

  return (
    <MeasurementsSelect
      colorScale={columnColorScale}
      value={selectedColumns}
      options={measurementOptions}
      onChange={setSelectedColumns}
      disabled={publicMode}
      readOnly={publicMode}
      modelFieldsMap={modelFieldsMap}
    />
  );
};
