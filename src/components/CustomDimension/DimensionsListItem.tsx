import React, { useState } from 'react';
import Image from 'next/image';
import { DocumentDuplicateIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import { ChevronDownIcon, EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import { Button, classNames, Dropdown, DropdownMenu, IMenuItem } from '#/packages/ui';
import { platformOptions } from '#/src/constants/PlatformOptions';
import type { AdsAccount } from '#/src/types/Workspace';
import type { AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
import type {
  CustomDimension,
  DimensionFilterExpression,
  DimensionRuleSpec,
  DimensionSqlExpression
} from '#/src/types/CustomDimension';
import { CustomDimensionType } from '#/src/types/CustomDimension';
import { useAdAccountsQuery } from '#/src/queries/useAdAccountsQuery';
import { useFilterConditionsLabels } from '#/src/components/filters/AdBreakdownFilter/AdBreakdownFilterLabel';
import { DimensionValueRuleFilterConditionLabel } from './DimensionValue/DimensionValueRuleFiltersLabel';

export const CustomDimensionsListItem: React.FC<{
  item: CustomDimension;
  onEdit: (opts?: { referenceValue?: string }) => void;
  onRemove?: () => void;
  onDuplicate?: () => void;
}> = (props) => {
  const { item, onEdit, onRemove, onDuplicate } = props;
  const [expanded, setExpanded] = useState(false);

  const dropdown = [
    onEdit && {
      id: 'edit',
      label: 'Edit',
      icon: PencilIcon,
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
      ? item.expressions.map((v) => v.rules.map((rule) => rule.adAccountId)).flat()
      : item.expressions.map((v) => v.rule.adAccountId);

  return (
    <div className={'flex flex-1 border rounded overflow-hidden group'}>
      <div className={'flex-1 overflow-hidden'}>
        <div
          className={classNames(
            'flex flex-1 items-center py-2 relative',
            expanded ? 'bg-gray-50' : 'hover:bg-gray-50'
          )}
        >
          <div className={'flex basis-1/3 items-center justify-between truncate'}>
            <Button
              color={'neutral'}
              weight={'inline'}
              className={'text-gray-600 hover:text-black p-2 px-4'}
              noBorder
              clickArea
              icon={ChevronDownIcon}
              iconProps={{ className: expanded ? '' : '-rotate-90' }}
              onClick={() => setExpanded((prev) => !prev)}
            />
            <div className={'flex flex-1 items-center justify-between truncate gap-x-4'}>
              <span className={'text-sm font-medium truncate'}>{item.name}</span>
            </div>
          </div>

          <div className={'flex basis-1/4 px-3 truncate'}>
            {expanded ? (
              <span className={'text-sm text-gray-500'}>Channels</span>
            ) : (
              <CustomDimensionsListItemChannels adAccountIds={adAccountIds} />
            )}
          </div>

          <div className={'flex flex-1 gap-x-8 truncate px-3 justify-between items-center'}>
            {expanded ? (
              <span className={'text-sm text-gray-500 truncate'}>Filters</span>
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
                icon={PencilIcon}
                iconProps={{ className: 'w-3 h-3' }}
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
                icon={PencilIcon}
                iconProps={{ className: 'w-3 h-3' }}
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
                  buttonProps={{ noBorder: true }}
                  icon={EllipsisHorizontalIcon}
                >
                  <DropdownMenu items={dropdown} />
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
                  ? (expression as DimensionFilterExpression).rules.map((rule) => rule.adAccountId)
                  : [(expression as DimensionSqlExpression).rule.adAccountId];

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
                      <CustomDimensionsListItemChannels adAccountIds={adAccountIds} />
                    </div>
                  </div>
                  <div className={'flex flex-1 text-sm truncate pr-4 shrink-[4]'}>
                    <div className={'pl-3 py-3 truncate'}>
                      {filters.map((filter, i) => (
                        <CustomDimensionsListItemFilters
                          key={i}
                          filters={filter}
                          adsAccountId={filter.adAccountId}
                        />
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

// const CustomDimensionsListItemToggle = (props) => {
//   const { item } = props;
//
//   const { mutate } = useUpdateCustomBreakdownMutation();
//
//   return (
//     <Switch
//       tip={{
//         content: item.visible ? 'Disable' : 'Enable',
//         positionStrategy: 'fixed',
//         place: 'left'
//       }}
//       isSelected={item.visible}
//       onChange={(visible) => {
//         mutate({ ...item, visible });
//       }}
//     />
//   );
// };

const CustomDimensionsListItemFilters: React.FC<{
  filters: AdBreakdownSpecsFilter;
  adsAccountId: AdsAccount['id'];
}> = (props) => {
  const { filters, adsAccountId } = props;

  const { operator, rules } = useFilterConditionsLabels({ value: filters, adsAccountId });

  return (
    <span className={'truncate'}>
      {rules.map((rule, i) => (
        <span key={i} className={'space-x-1 '}>
          {i === 0 ? 'Where' : ` ${operator}`}{' '}
          <DimensionValueRuleFilterConditionLabel rule={rule} className={''} />
        </span>
      ))}
    </span>
  );
};

const CustomDimensionsListItemChannels: React.FC<{
  adAccountIds: AdsAccount['id'][];
}> = (props) => {
  const { adAccountIds } = props;
  const { data: adAccounts } = useAdAccountsQuery();

  const selectedAdAccounts = Array.from(
    new Set(adAccountIds.map((id) => adAccounts?.find((acc) => acc.id === id)).filter(Boolean))
  ) as AdsAccount[];

  return (
    <>
      {selectedAdAccounts.map((adAccount) => {
        const platform = adAccount.type;
        const config = platformOptions.find((config) => config.value === platform);

        return config ? (
          <div key={adAccount.id} className={'flex items-center gap-x-2 truncate'}>
            <Image key={platform} src={config.imgSrc} alt={'platform'} width={16} height={16} />
            <span className={'text-sm truncate hidden sm:block'}>{adAccount.adsAccountName}</span>
          </div>
        ) : null;
      })}
    </>
  );
};
