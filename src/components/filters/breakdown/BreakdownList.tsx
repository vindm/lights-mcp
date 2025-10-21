import { XMarkIcon as XMarkIconSolid } from '@heroicons/react/20/solid';
import { CubeIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { SelectedBreakdown } from '#/packages/custom-dimension/hooks/useBreakdowns';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { IMenuItem, classNames } from '#/packages/ui';
import {
  ListItem,
  ListReorderable,
  ListReorderableProps
} from '#/packages/ui/src/components/ListReorderable';
import { MaximizeIcon } from '#/packages/ui/src/icons/MaximizeIcon';
import { MinimizeIcon } from '#/packages/ui/src/icons/MinimizeIcon';
import { BREAKDOWN_LIST_GAP_CLASSNAME } from './BreakdownControl';
import { BreakdownSelectSingle } from './BreakdownSelect';

type BreakdownListProps = {
  breakdowns: SelectedBreakdown[];
  renderBreakdownItemConfig: {
    breakdownOptions: IMenuItem<Breakdown>[];
    triggerButtonProps: Record<string, unknown>;
    isDisabled?: boolean;
    adsAccounts?: AdsAccount[];
    onSelectOpen: (open: boolean) => void;
    onBreakdownChange: (newValue: Breakdown | null, index: number) => void;
    onBreakdownRemove: (id: Breakdown) => void;
    onCustomBreakdownReplace: (id: string) => void;
    onCustomBreakdownFormOpen: (id: string) => void;
    onCustomBreakdownEdit: (id: string) => void;
    onCustomBreakdownFormClose: () => void;
  };
  onReorder: (reorderedItems: Breakdown[]) => void;
};

const isCustomBreakdownDraftApplied = (item: SelectedBreakdown) =>
  typeof item.group === 'undefined' && typeof item.expressions !== 'undefined';

const prefixLabel = (index: number) => (index === 0 ? 'Group by:' : '');

export const BreakdownList = ({
  breakdowns,
  renderBreakdownItemConfig,
  onReorder
}: BreakdownListProps) => {
  const isSingleBreakdown = breakdowns.length === 1;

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

    const {
      breakdownOptions: dimensionsOptions,
      triggerButtonProps,
      isDisabled = false,
      adsAccounts = [],
      onSelectOpen,
      onBreakdownChange,
      onCustomBreakdownReplace,
      onBreakdownRemove,
      onCustomBreakdownEdit,
      onCustomBreakdownFormClose
    } = renderBreakdownItemConfig;

    const remainingBreakdownOptions = dimensionsOptions.filter(
      (option) => !breakdowns.some((breakdown) => breakdown.id === option.id)
    );

    const selectedBreakdownOption = dimensionsOptions.find(
      ({ id }) => id === item.id
    ) as IMenuItem<Breakdown>;

    const finalBreakdownOptions = selectedBreakdownOption
      ? [selectedBreakdownOption, ...remainingBreakdownOptions]
      : remainingBreakdownOptions;

    const actions = [];

    if (breakdownItem.type === 'custom') {
      const isExpanded = breakdownItem.shouldShowCustomBreakdownForm;

      actions.push({
        id: 'edit',
        tip: [isExpanded ? 'Minimize' : 'Expand', item.label].filter(Boolean).join(' '),
        icon: isExpanded ? MinimizeIcon : MaximizeIcon,
        onClick: isExpanded ? onCustomBreakdownFormClose : () => onCustomBreakdownEdit(item.id)
      });

      if (isCustomBreakdownDraftApplied(breakdownItem) && !isSingleBreakdown) {
        actions.push(createRemoveAction(item, onBreakdownRemove));
      }
    } else if (!isSingleBreakdown) {
      actions.push(createRemoveAction(item, onBreakdownRemove));
    }

    return (
      <BreakdownSelectSingle
        key={item.id}
        value={item.id as Breakdown}
        prefix={prefixLabel(index)}
        options={finalBreakdownOptions}
        isActive={breakdownItem.shouldShowCustomBreakdownForm}
        isStatic={isDisabled}
        onOpenChange={onSelectOpen}
        adsAccounts={adsAccounts}
        buttonProps={triggerButtonProps}
        onChange={(newValue) => onBreakdownChange(newValue, index)}
        shouldShowCustomBreakdown={breakdownItem.shouldShowCustomBreakdownForm}
        selectedBreakdown={item}
        onBreakdownCreate={isDisabled ? undefined : () => onCustomBreakdownReplace(item.id)}
        actions={actions}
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
