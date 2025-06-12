import { Key, ReactNode } from 'react';
import { ListBox, ListBoxItem, useDragAndDrop } from 'react-aria-components';
import { Button, DragButton, classNames } from '#/packages/ui';
import styles from './styles.module.css';
import { MetricPresetType } from '../types';
import { useMetricsPresets } from './MetricsPresetsContext';

export const MetricsColumnsOrder = () => {
  const {
    metricOptions,
    state: { selectedPreset }
  } = useMetricsPresets();

  const items = metricOptions
    .filter((item) => selectedPreset?.metrics.includes(item.id?.toString() ?? ''))
    .sort(
      (a, b) =>
        (selectedPreset?.metrics ?? []).indexOf(a.id?.toString() ?? '') -
        (selectedPreset?.metrics ?? []).indexOf(b.id?.toString() ?? '')
    )
    .map((item) => ({
      id: item.id,
      name: item.label
    }));

  return (
    <div className='flex pt-4 pl-4 flex-col gap-y-1 w-[30%]'>
      <span className='text-sm font-medium w-fit'>Columns order</span>

      {selectedPreset && items.length > 0 ? (
        <ExampleMetricsColumnsOrder items={items} />
      ) : (
        <div className='w-full h-full flex items-center justify-center'>
          <span className='text-sm text-gray-500'>No metrics selected</span>
        </div>
      )}
    </div>
  );
};

const ExampleMetricsColumnsOrder = ({
  items
}: {
  items: { id: Key | null; name: ReactNode & string }[];
}) => {
  const {
    dispatch,
    state: { selectedPreset }
  } = useMetricsPresets();
  const disabled = selectedPreset?.category === MetricPresetType.DEFAULT;
  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (keys) =>
      [...keys].map((key) => ({
        'text/plain': items.find((item) => item.id === key)?.name ?? 'Untitled preset'
      })),
    onReorder(e) {
      const targetKey = e.target.key as string;
      const draggedKeys = [...e.keys] as string[];

      const newMetrics = [...items];
      const targetIndex = newMetrics.findIndex((item) => item.id === targetKey);

      draggedKeys.forEach((key) => {
        const draggedIndex = newMetrics.findIndex((item) => item.id === key);
        if (draggedIndex !== -1) {
          const [draggedItem] = newMetrics.splice(draggedIndex, 1);
          newMetrics.splice(
            e.target.dropPosition === 'before' ? targetIndex : targetIndex,
            0,
            draggedItem
          );
        }
      });

      dispatch({
        type: 'UPDATE_PRESET',
        payload: {
          id: selectedPreset?.id ?? '',
          name: selectedPreset?.name ?? '',
          metrics: newMetrics.map((item) => item.id?.toString() ?? '')
        }
      });
    }
  });

  return (
    <div className={classNames(styles.listBox, 'overflow-y-auto pr-4 pb-4')}>
      <ListBox
        aria-label='Metrics columns order'
        selectionMode='multiple'
        items={items}
        dragAndDropHooks={dragAndDropHooks}
        disabledKeys={disabled ? items.map((item) => item.id?.toString() ?? '') : undefined}
      >
        {(item) => (
          <ListBoxItem textValue={item.name} className={'flex flex-row relative group my-1'}>
            <DragButton
              onClick={(e) => e.stopPropagation()}
              className={classNames(
                'absolute left-0 top-0 bottom-0 m-auto opacity-50 pointer-events-none',
                disabled && 'cursor-default'
              )}
              // isDisabled={disabled}
              // isStatic={disabled}
            />
            <Button
              isDisabled={disabled}
              isStatic={disabled}
              component={'div'}
              size='lg'
              color={'neutral'}
              weight={'ghost'}
              className={classNames(
                'w-full font-normal truncate text-left p-2 pl-6 py-1.5 group-hover:bg-neutral-100 cursor-grab',
                disabled && 'cursor-default'
              )}
              noBorder
            >
              {item.name}
            </Button>
          </ListBoxItem>
        )}
      </ListBox>
    </div>
  );
};
