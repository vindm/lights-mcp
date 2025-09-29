import { XMarkIcon as XMarkIconSolid } from '@heroicons/react/20/solid';
import { CubeIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { SelectedBreakdown } from '#/packages/custom-dimension/hooks/useBreakdowns';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { Button, IMenuItem, classNames } from '#/packages/ui';
import {
  ListItem,
  ListReorderable,
  ListReorderableProps
} from '#/packages/ui/src/components/ListReorderable';
import { BREAKDOWN_LIST_GAP_CLASSNAME } from './BreakdownControl';
import { BreakdownSelectSingle } from './BreakdownSelect';

type CustomBreakdownConfig = {
  isLoading: boolean;
  onFormOpen: (id: string) => void;
  onEdit: (id: string) => void;
  onFormClose: () => void;
  onRemove: (id: Breakdown) => void;
};

type RegularBreakdownConfig = {
  dimensionsOptions: IMenuItem<Breakdown>[];
  triggerButtonProps: Record<string, unknown>;
  isDisabled?: boolean;
  adsAccounts?: AdsAccount[];
  onOpenChange: (open: boolean) => void;
  onChange: (newValue: Breakdown | null, index: number) => void;
  onRemove: (id: Breakdown) => void;
  onBreakdownCreate: (id: string) => void;
};

type BreakdownListProps = {
  breakdowns: SelectedBreakdown[];
  renderBreakdownItemConfig: {
    customBreakdown: CustomBreakdownConfig;
    regularBreakdown: RegularBreakdownConfig;
  };
  onReorder: (reorderedItems: Breakdown[]) => void;
};

const isCustomBreakdownDraftApplied = (item: SelectedBreakdown) =>
  typeof item.group === 'undefined' && typeof item.expressions !== 'undefined';

const prefixLabel = (index: number) => (index === 0 ? 'Group by:' : '');

export const BreakdownList = ({
  breakdowns,
  renderBreakdownItemConfig: {
    customBreakdown: customBreakdownConfig,
    regularBreakdown: regularBreakdownConfig
  },
  onReorder
}: BreakdownListProps) => {
  const handleReorder: ListReorderableProps['onReorder'] = (reorderedItems) => {
    onReorder(reorderedItems.map((item) => item.id as Breakdown));
  };

  const createRemoveAction = (item: SelectedBreakdown, onRemove: (id: Breakdown) => void) => ({
    id: 'reset',
    tip: ['Remove', item.label].join(' '),
    'data-testid': ['remove', item.id].join('-'),
    icon: XMarkIconSolid,
    onClick: () => onRemove(item.id as Breakdown)
  });

  const renderBreakdownItem = (item: SelectedBreakdown, index: number) => {
    if (!item) {
      // FIXME: workaround for a bug where dragging the first breakdown to the last position,
      // then deleting it, causes item to be undefined
      return <></>;
    }

    const breakdownItem = breakdowns[index];

    if (item.type === 'custom') {
      const {
        isLoading,
        onEdit,
        onFormClose,
        onRemove: onRemoveCustomBreakdown
      } = customBreakdownConfig;
      return (
        <Button
          key={item.id}
          size='sm'
          component={'div'}
          color='white'
          weight='outline'
          isActive={item.shouldShowCustomBreakdownForm}
          isLoading={isLoading}
          className={classNames('sm:max-w-[360px] max-w-[90vw]')}
          onClick={() => onEdit(item.id)}
          actions={
            breakdowns.length > 1
              ? [
                  createRemoveAction(
                    item,
                    isCustomBreakdownDraftApplied(item) ? onRemoveCustomBreakdown : onFormClose
                  )
                ]
              : []
          }
        >
          <div className={classNames('truncate')} data-tooltip-id={`group-tag-tooltip-${item.id}`}>
            {`${prefixLabel(index)} ${item.label || 'Custom breakdown'}`}
          </div>
        </Button>
      );
    }

    const {
      dimensionsOptions,
      triggerButtonProps,
      isDisabled = false,
      adsAccounts = [],
      onOpenChange,
      onChange,
      onBreakdownCreate,
      onRemove: onRemoveRegularBreakdown
    } = regularBreakdownConfig;

    const remainingBreakdownOptions = dimensionsOptions.filter(
      (option) => !breakdowns.some((breakdown) => breakdown.id === option.id)
    );

    const selectedBreakdownOption = dimensionsOptions.find(
      ({ id }) => id === item.id
    ) as IMenuItem<Breakdown>;

    const finalBreakdownOptions = selectedBreakdownOption
      ? [selectedBreakdownOption, ...remainingBreakdownOptions]
      : remainingBreakdownOptions;

    return (
      <BreakdownSelectSingle
        key={item.id}
        value={item.id as Breakdown}
        prefix={prefixLabel(index)}
        options={finalBreakdownOptions}
        isActive={breakdownItem.shouldShowCustomBreakdownForm}
        isStatic={isDisabled}
        onOpenChange={onOpenChange}
        adsAccounts={adsAccounts}
        buttonProps={triggerButtonProps}
        onChange={(newValue) => onChange(newValue, index)}
        shouldShowCustomBreakdown={breakdownItem.shouldShowCustomBreakdownForm}
        onBreakdownCreate={() => onBreakdownCreate(item.id)}
        actions={breakdowns.length > 1 ? [createRemoveAction(item, onRemoveRegularBreakdown)] : []}
      />
    );
  };

  return (
    <ListReorderable
      // although the gap here hs no effect given display is being set to contents
      // we still pass it through so that internally the drop indicator is computed correctly
      className={classNames('max-w-full', BREAKDOWN_LIST_GAP_CLASSNAME, 'contents')}
      data-testid='breakdowns-list'
      aria-label='Groups tags'
      selectionMode={'single'}
      icon={CubeIcon}
      items={breakdowns as ListItem[]}
      onReorder={handleReorder}
      renderItem={renderBreakdownItem as ListReorderableProps['renderItem']}
      shouldPreventDrag={(item) => item.id === 'custom-breakdown'}
    />
  );
};
