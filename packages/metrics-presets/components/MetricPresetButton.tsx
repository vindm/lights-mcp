import { EyeIcon, EyeSlashIcon } from '@heroicons/react/16/solid';
import { EllipsisHorizontalIcon } from '@heroicons/react/24/outline';
import { useRef, useState } from 'react';
import { Button, Dropdown, DropdownMenu, NameInput, classNames } from '#/packages/ui';
import { CategoryPreset, MetricPreset, MetricPresetAction, MetricPresetType } from '../types';
import { useMetricsPresets } from './MetricsPresetsContext';
import { NEW_PRESET_ID } from '../const';

export const MetricPresetButton = ({
  preset,
  category
}: {
  preset: MetricPreset;
  category: CategoryPreset;
}) => {
  const {
    dispatch,
    state: { selectedPreset },
    deletePreset,
    isDeleting,
    updatePresetVisibility,
    isUpdating
  } = useMetricsPresets();

  const [optionsOpen, setOptionsOpen] = useState(false);
  const [isRenaming, setIsRenaming] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const isNewPreset = preset.id.startsWith(NEW_PRESET_ID);

  return (
    <div className='-ml-2 relative group'>
      <Button
        component={isNewPreset ? 'div' : 'button'}
        size='lg'
        color={'neutral'}
        weight={'ghost'}
        className={classNames(
          'w-full font-normal text-left p-2 py-1.5 group-hover:bg-neutral-100',
          !preset.visible && 'opacity-50',
          optionsOpen && 'bg-neutral-100',
          isNewPreset && 'cursor-default'
        )}
        noBorder
        onClick={() => {
          if (!isNewPreset) {
            dispatch({ type: 'SET_SELECTED_PRESET_ID', payload: preset.id });
          }
        }}
        isActive={selectedPreset?.id === preset.id}
        isLoading={isDeleting || isUpdating}
        autoFocus={false}
        isDisabled={isDeleting || isUpdating}
      >
        {isNewPreset || isRenaming ? (
          <NameInput
            type='text'
            autoFocus
            className='w-full focus:!border-none focus:!ring-0 focus:!shadow-none focus:!outline-none !border-none bg-transparent !shadow-none text-sm p-0 m-0 !outline-none'
            placeholder='Untitled preset'
            value={selectedPreset?.name}
            ref={inputRef}
            onChange={(newValue) => {
              dispatch({
                type: 'UPDATE_PRESET',
                payload: {
                  id: preset.id,
                  name: newValue,
                  metrics: selectedPreset?.metrics ?? []
                }
              });
            }}
          />
        ) : (
          preset.name || 'Untitled preset'
        )}
      </Button>

      {category.categoryType === MetricPresetType.DEFAULT ? (
        <Button
          size='lg'
          icon={preset.visible ? EyeSlashIcon : EyeIcon}
          tip={preset.visible ? 'Hide from list' : 'Show in list'}
          color='neutral'
          weight='inline'
          className='absolute right-0 top-0 h-full opacity-0 group-hover:opacity-50 hover:!opacity-100 transition-opacity px-2'
          noBorder
          onClick={() => updatePresetVisibility(preset.id, !preset.visible)}
          isLoading={isUpdating}
        />
      ) : !isNewPreset ? (
        <Dropdown
          size='lg'
          icon={EllipsisHorizontalIcon}
          color='neutral'
          weight='inline'
          containerClassName={classNames(
            'absolute right-0 top-0 h-full opacity-0 group-hover:opacity-50 hover:!opacity-100 transition-opacity',
            optionsOpen && 'opacity-100'
          )}
          buttonClassName='px-2 h-full'
          buttonProps={{ noBorder: true }}
          open={optionsOpen}
          onOpenChange={setOptionsOpen}
        >
          <DropdownMenu
            hiddenKeys={[]}
            items={[
              {
                id: MetricPresetAction.RENAME,
                label: 'Rename',
                onClick: () => {
                  setIsRenaming(true);
                  inputRef?.current?.focus();
                  dispatch({ type: 'SET_SELECTED_PRESET_ID', payload: preset.id });
                }
              },
              // {
              //   id: MetricPresetAction.DUPLICATE,
              //   label: 'Duplicate'
              // },
              {
                id: MetricPresetAction.DELETE,
                label: 'Delete',
                onClick: () => {
                  deletePreset(preset.id);
                }
              }
            ]}
            selectedKeys={[]}
            selectionMode='single'
          />
        </Dropdown>
      ) : null}
    </div>
  );
};
