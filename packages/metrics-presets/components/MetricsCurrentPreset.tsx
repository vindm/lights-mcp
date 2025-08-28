import { Key } from 'react';
import { MenuSectionHeaderWithSuperadsScores } from '#/packages/report/components/MenuSectionHeaderWithSuperadsScores';
import { DropdownMenu, DropdownMenuSearchField, useDropdownMenu } from '#/packages/ui';
import { MenuItemsGroup, MenuKey } from '#/packages/ui/src/components/Menu/types';
import { MetricPresetType } from '../types';
import { useMetricsPresets } from './MetricsPresetsContext';

export const MetricsCurrentPreset = () => {
  const {
    dispatch,
    metricOptions: items,
    state: { selectedPreset }
  } = useMetricsPresets();
  const disabled = selectedPreset?.category === MetricPresetType.DEFAULT;
  const handleSelectionChange = (keys: MenuKey | MenuKey[]) => {
    if (selectedPreset) {
      dispatch({
        type: 'UPDATE_PRESET',
        payload: {
          id: selectedPreset.id,
          name: selectedPreset.name,
          metrics: Array.from(keys as Key[]).map((key) => key.toString())
        }
      });
    }
  };

  const { setValue, groups, filter, hiddenKeys, selectedKeys, disabledKeys, onFilterChange, sort } =
    useDropdownMenu({
      options: items,
      selectedKeys: selectedPreset?.metrics ?? [],
      disabledKeys: disabled ? items.map((item) => item.id as MenuKey) : [],
      hiddenKeys: disabled
        ? items
            .map((item) => item.id as MenuKey)
            .filter((key) => !selectedPreset?.metrics.includes(key.toString()))
        : [],
      withMultiple: true,
      onChange: handleSelectionChange
    });

  return (
    <div className='flex border-gray-200 border-l border-r pt-4 px-2 flex-col gap-y-1 w-[35%]'>
      <span className='text-sm font-medium mx-2'>Metrics in this preset</span>

      {selectedPreset ? (
        <>
          <DropdownMenuSearchField
            value={filter}
            placeholder={'Search metrics...'}
            aria-label={'Search metrics'}
            onChange={(e) => onFilterChange(e?.target?.value)}
          />
          <DropdownMenu
            groups={groups.map((group) => ({
              ...(group as MenuItemsGroup),
              expanded: true
            }))}
            selectedKeys={selectedKeys}
            hiddenKeys={hiddenKeys}
            disabledKeys={disabledKeys}
            sortFn={sort}
            autoFocus={false}
            selectionMode={'multiple'}
            collapseMode={'multiple'}
            className='w-full !max-h-[100vh]'
            onSelectionChange={setValue}
            MenuSectionHeaderComponent={MenuSectionHeaderWithSuperadsScores}
          />
        </>
      ) : (
        <div className='w-full h-full flex items-center justify-center'>
          <span className='text-sm text-gray-500'>No preset selected</span>
        </div>
      )}
    </div>
  );
};
