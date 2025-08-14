import { Key, useCallback, useState } from 'react';
import { createBaseColumn } from '#/packages/model/hooks/AdBreakdownModel/utils/columns';
import {
  AdBreakdownModel,
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn
} from '#/packages/model/types/AdBreakdownModel';
import { Button, Dropdown, DropdownMenu, Skeleton } from '#/packages/ui';
import { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { MetricsDropdownContent } from '#/src/components/metrics/MetricsDropdownContent';

import { useMetricsPresets } from './MetricsPresetsContext';
import { useMetricPresetsQuery } from '../queries/useMetricPresetsQuery';

export const MetricsPresetsDropdown = ({
  columns,
  setColumns,
  metricPreset,
  setMetricPreset,
  options
}: {
  columns: AdBreakdownSpecs['columns'];
  setColumns: AdBreakdownModel['setColumns'];
  metricPreset: AdBreakdownSpecs['config']['metricPreset'];
  setMetricPreset: AdBreakdownModel['setMetricPreset'];
  options: MetricsDropdownOption[];
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const {
    dispatch,
    state: { adsAccountIds },
    modal: { open: openMetricPresetsModal }
  } = useMetricsPresets();

  const { data: presets = [], isLoading: isLoadingPresets } = useMetricPresetsQuery(
    adsAccountIds[0]
  );

  const selectedKeys = columns
    .map((it) => it.propertyName)
    .filter((it) => !['countAdId', 'thumbnailUrl'].includes(it));

  const handleMeasurementsChange = useCallback(
    (keys: Key | Key[]) => {
      const _keysArray = Array.isArray(keys) ? keys : [keys];
      const keysArray = [..._keysArray, 'countAdId', 'thumbnailUrl'];
      setColumns([
        ...keysArray.map((key) => createBaseColumn(key as string))
      ] as AdBreakdownSpecsColumn[]);
    },
    [setColumns]
  );

  const [intermediateKeys, setIntermediateKeys] = useState<string[]>(selectedKeys);

  const handleIntermediateMeasurementsChange = useCallback(
    (keys: Key | Key[]) => {
      const keysArray = Array.isArray(keys) ? keys : [keys];

      setIntermediateKeys(keysArray.map((key) => key.toString()));
    },
    [setIntermediateKeys]
  );

  const apply = useCallback(() => {
    handleMeasurementsChange(intermediateKeys);
    setIsOpen(false);
  }, [intermediateKeys, handleMeasurementsChange]);

  const saveAsNewPreset = useCallback(() => {
    dispatch({ type: 'CREATE_PRESET', payload: { metrics: intermediateKeys } });
    openMetricPresetsModal();
    setIsOpen(false);
  }, [dispatch, intermediateKeys, openMetricPresetsModal]);

  const currentPreset = presets.find((preset) => preset.id === metricPreset);

  return (
    <Skeleton active={isLoadingPresets} className='w-full'>
      <Dropdown
        color={'white'}
        weight={'outline'}
        label={`Columns: ${metricPreset && currentPreset ? currentPreset.name || 'Untitled preset' : 'Custom'}`}
        withChevron
        onOpenChange={setIsOpen}
        open={isOpen}
      >
        <DropdownMenu
          hiddenKeys={[]}
          groups={[
            {
              items: [
                {
                  id: 'custom',
                  label: 'Custom',
                  current: metricPreset === null,
                  submenu: (
                    <MetricsDropdownContent
                      options={options}
                      selectedKeys={intermediateKeys}
                      onSelectionChange={handleIntermediateMeasurementsChange}
                      extra={
                        <div className='flex gap-x-2 justify-end border-t border-t-gray-200 p-3'>
                          <Button
                            size='md'
                            color={'primary'}
                            weight={'outline'}
                            onClick={() => saveAsNewPreset()}
                          >
                            Save as new preset
                          </Button>
                          <Button size='md' color={'primary'} onClick={() => apply()}>
                            Apply
                          </Button>
                        </div>
                      }
                    />
                  ),
                  submenuClassName: '!h-[460px] !max-h-[460px]'
                },
                ...presets
                  .filter((preset) => preset.visible)
                  .map((preset) => ({
                    id: preset.id,
                    label: preset.name || 'Untitled preset',
                    onClick: () => {
                      setIntermediateKeys(preset.metrics);
                      setMetricPreset(preset);
                    },
                    current: metricPreset === preset.id
                  }))
              ]
            },
            {
              items: [
                {
                  id: 'manage-presets',
                  label: 'Manage presets',
                  onClick: openMetricPresetsModal
                }
              ]
            }
          ]}
          selectedKeys={[]}
          selectionMode='single'
        />
      </Dropdown>
    </Skeleton>
  );
};
