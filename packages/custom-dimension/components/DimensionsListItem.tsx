import { ChevronDownIcon, EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import { DocumentDuplicateIcon, PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline';
import React, { useState } from 'react';
import type {
  CustomDimension,
  DimensionFilterExpression,
  DimensionRuleSpec,
  DimensionSqlExpression
} from '#/packages/custom-dimension/types/CustomDimension';
import { CustomDimensionType } from '#/packages/custom-dimension/types/CustomDimension';
import { Button, Dropdown, DropdownMenu, IMenuItem, classNames } from '#/packages/ui';
import { DimensionsListItemChannels } from './DimensionsListItemChannels';
import { DimensionsListItemFilters } from './DimensionsListItemFilters';

export const CustomDimensionsListItem: React.FC<{
  item: CustomDimension;
  onEdit: (opts?: { referenceValue?: string }) => void;
  onRemove?: () => void;
  onDuplicate?: () => void;
}> = (props) => {
  const { item, onEdit, onRemove, onDuplicate } = props;
  const [expanded, setExpanded] = useState(false);

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dropdown = [
    onEdit && {
      id: 'edit',
      label: 'Edit',
      icon: PencilSquareIcon,
      onClick: () => onEdit()
    },
    onDuplicate && {
      id: 'duplicate',
      label: 'Duplicate',
      icon: DocumentDuplicateIcon,
      onClick: () => onDuplicate()
    },
    onRemove && {
      id: 'remove',
      label: 'Remove',
      icon: TrashIcon,
      onClick: () => onRemove()
    }
  ].filter(Boolean) as IMenuItem[];

  const adAccountIds =
    item.breakdownType === CustomDimensionType.GROUP_EXPRESSION
      ? item.expressions
          .map((v) => v.rules.map((rule) => rule.adAccountIds))
          .flat(2)
          .filter(Boolean)
      : item.expressions
          .map((v) => v.rule.adAccountIds)
          .flat()
          .filter(Boolean);

  return (
    <div className={'flex flex-1 border rounded overflow-hidden group'}>
      <div className={'flex-1 overflow-hidden'}>
        <div
          className={classNames(
            'flex flex-1 items-center py-2 relative cursor-pointer select-none',
            expanded ? 'bg-gray-50' : 'hover:bg-gray-50'
          )}
          role={'button'}
          aria-label={expanded ? 'Collapse' : 'Expand'}
          onClick={() => {
            setExpanded((prev) => !prev);
          }}
        >
          <div className={'flex basis-1/3 items-center justify-between truncate'}>
            <ChevronDownIcon
              className={classNames(
                'w-4 h-4 text-gray-600 hover:text-black m-2 mx-4',
                expanded ? '' : '-rotate-90'
              )}
            />
            <div className={'flex flex-1 items-center justify-between truncate gap-x-4'}>
              <span className={'text-sm font-medium truncate'}>{item.name}</span>
            </div>
          </div>

          <div className={'flex md:basis-1/4 px-3 truncate'}>
            {expanded ? (
              <span className={'text-sm text-gray-500'}>Ad accounts</span>
            ) : (
              <DimensionsListItemChannels adAccountIds={adAccountIds} />
            )}
          </div>

          <div className={'flex flex-1 gap-x-8 truncate px-3 justify-between items-center'}>
            {expanded ? (
              <span className={'text-sm text-gray-500 truncate'}>Conditions</span>
            ) : (
              <p className={'text-sm text-gray-500 truncate'}>{item.description}</p>
            )}
            <div className={'flex items-center gap-x-2'}>
              <Button
                color={'tertiary'}
                className={classNames(
                  'relative z-10 transition hidden sm:flex ',
                  expanded ? '' : 'sm:opacity-0 group-hover:opacity-100'
                )}
                icon={PencilSquareIcon}
                iconProps={{ className: 'w-4 h-4 -mt-0.5' }}
                onClick={() => onEdit()}
              >
                Edit
              </Button>
              <Button
                color={'tertiary'}
                className={classNames(
                  'relative z-10 transition sm:hidden',
                  expanded ? '' : 'sm:opacity-0 group-hover:opacity-100'
                )}
                icon={PencilSquareIcon}
                iconProps={{ className: 'w-4 h-4' }}
                onClick={() => onEdit()}
              />
              <div className={'flex items-center gap-x-2 relative z-10'}>
                {/*<CustomDimensionsListItemToggle item={item} />*/}
                <Dropdown
                  size={'sm'}
                  type={'menu'}
                  color={'neutral'}
                  weight={'ghost'}
                  placement={'bottom end'}
                  buttonProps={{ noBorder: true, 'data-testid': 'cd-action-btn' }}
                  icon={EllipsisHorizontalIcon}
                  controlled
                  open={dropdownOpen}
                  onOpenChange={setDropdownOpen}
                >
                  <DropdownMenu
                    collapseMode={'single'}
                    items={dropdown.map((v) => ({
                      ...v,
                      onClick: (e) => {
                        v.onClick?.(e);
                        setDropdownOpen(false);
                      }
                    }))}
                  />
                </Dropdown>
              </div>
            </div>
          </div>
        </div>

        {expanded ? (
          <div className={''}>
            {item.expressions.map((expression, i) => {
              const value =
                item.breakdownType === CustomDimensionType.GROUP_EXPRESSION
                  ? (expression as DimensionFilterExpression).groupName
                  : (expression as DimensionSqlExpression).expression;

              const adAccountIds =
                item.breakdownType === CustomDimensionType.GROUP_EXPRESSION
                  ? (expression as DimensionFilterExpression).rules
                      .map((rule) => rule.adAccountIds)
                      .flat()
                  : (expression as DimensionSqlExpression).rule.adAccountIds;

              const filters: DimensionRuleSpec[] =
                item.breakdownType === CustomDimensionType.GROUP_EXPRESSION
                  ? (expression as DimensionFilterExpression).rules
                  : [(expression as DimensionSqlExpression).rule];

              return (
                <div
                  key={expression.id || value || i}
                  className={
                    'flex items-center border-t border-gray-100 hover:bg-gray-100 cursor-pointer'
                  }
                  onClick={() => {
                    onEdit({ referenceValue: value });
                  }}
                >
                  <div className={'flex basis-1/3 border-r border-gray-100 pl-12 truncate'}>
                    <div className={'text-sm text-gray-700 font-medium pr-3 py-3 truncate'}>
                      <span className={'truncate'}>{value}</span>
                    </div>
                  </div>
                  <div className={'flex basis-1/4 border-r border-gray-100 truncate'}>
                    <div className={'px-3 py-3 truncate'}>
                      <DimensionsListItemChannels adAccountIds={adAccountIds} />
                    </div>
                  </div>
                  <div className={'flex flex-1 text-sm truncate pr-4 shrink-[4]'}>
                    <div className={'pl-3 py-3 truncate'}>
                      {filters.map((filter, i) => (
                        <span key={i}>
                          {i === 0 ? '' : ' or '}
                          <DimensionsListItemFilters
                            key={i}
                            filters={filter}
                            adsAccountIds={filter.adAccountIds}
                          />
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
    </div>
  );
};
