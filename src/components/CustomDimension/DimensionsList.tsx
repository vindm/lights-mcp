import React, { useState } from 'react';
import Image from 'next/image';
import { EllipsisHorizontalIcon, VariableIcon, ChevronDownIcon } from '@heroicons/react/20/solid';
import { DocumentDuplicateIcon, PencilIcon } from '@heroicons/react/24/outline';
import { Button, classNames, Dropdown, DropdownMenu, Modal } from '#/packages/ui';
import { useAdAccountsQuery } from '#/src/queries/useAdAccountsQuery';
import { platformOptions } from '#/src/constants/PlatformOptions';
import { EditDimensionForm } from './EditDimensionForm';
import { AdsAccount } from '#/src/types/Workspace';
import { TrashIcon } from '@heroicons/react/24/outline';
import { DimensionValueRuleFilterConditionLabel } from '#/src/components/CustomDimension/DimensionValue/DimensionValueRuleFiltersLabel';
import { useFilterConditionsLabels } from '#/src/components/filters/AdBreakdownFilter/AdBreakdownFilterLabel';
import { DeleteDimensionModal } from '#/src/components/CustomDimension/DeleteDimensionModal';
import { CreateDimensionForm } from '#/src/components/CustomDimension/CreateDimensionForm';

export const CustomDimensionsList = (props) => {
  const { data } = props;

  const [editModal, setEditModal] = useState(null);
  const [deleteModal, setDeleteModal] = useState(null);
  const [duplicateModal, setDuplicateModal] = useState(null);

  return (
    <div>
      {deleteModal && (
        <DeleteDimensionModal item={deleteModal} onClose={() => setDeleteModal(null)} />
      )}
      {editModal && (
        <Modal show size={'2xl'} onClose={() => setEditModal(null)} title={'Edit custom dimension'}>
          <EditDimensionForm value={editModal} onSuccess={() => setEditModal(null)} />
        </Modal>
      )}
      {duplicateModal && (
        <Modal
          show
          size={'2xl'}
          onClose={() => setDuplicateModal(null)}
          title={'Create custom dimension'}
        >
          <CreateDimensionForm value={duplicateModal} onSuccess={() => setDuplicateModal(null)} />
        </Modal>
      )}
      <ul className={'flex flex-col gap-y-2'}>
        {data.map((it) => (
          <li key={it.name}>
            <CustomDimensionsListItem
              item={it}
              onEdit={() => setEditModal(it)}
              onRemove={() => setDeleteModal(it)}
              onDuplicate={() => setDuplicateModal({ ...it, name: '' })}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export const CustomDimensionsListItem = (props) => {
  const { item, onEdit, onRemove, onDuplicate } = props;
  const [expanded, setExpanded] = useState(false);

  const dropdown = [
    {
      id: 'duplicate',
      label: 'Duplicate',
      icon: DocumentDuplicateIcon,
      onClick: () => onDuplicate()
    },
    {
      id: 'remove',
      label: 'Remove',
      icon: TrashIcon,
      onClick: () => onRemove()
    }
  ];

  const adAccountIds =
    item.breakdownType === 'GROUP_EXPRESSION'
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
              {/*<Button*/}
              {/*  color={'tertiary'}*/}
              {/*  className={classNames(*/}
              {/*    'relative z-10 transition',*/}
              {/*    expanded ? '' : 'opacity-0 group-hover:opacity-100'*/}
              {/*  )}*/}
              {/*  icon={DocumentDuplicateIcon}*/}
              {/*  onClick={() => onEdit()}*/}
              {/*/>*/}
              <div className={'relative z-10'}>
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
            {item.expressions.map((v) => {
              const value = item.breakdownType === 'GROUP_EXPRESSION' ? v.groupName : v.expression;

              const adAccountIds =
                item.breakdownType === 'GROUP_EXPRESSION'
                  ? v.rules.map((rule) => rule.adAccountId)
                  : [v.rule.adAccountId];

              const filters = item.breakdownType === 'GROUP_EXPRESSION' ? v.rules : [v.rule];

              return (
                <div key={v.id} className={'flex items-center border-t border-gray-100'}>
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
                      {filters.map((filter) => (
                        <CustomDimensionsListItemFilters
                          filters={filter}
                          adsAccountId={filter.adsAccountId}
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

const CustomDimensionsListItemFilters = (props) => {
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

const CustomDimensionsListItemChannels = (props) => {
  const { adAccountIds } = props;
  const { data: adAccounts } = useAdAccountsQuery();

  return Array.from(
    new Set(adAccountIds.map((id) => adAccounts?.find((acc) => acc.id === id)))
  ).map((adAccount: AdsAccount) => {
    const platform = adAccount.type;
    const config = platformOptions.find((config) => config.value === platform);

    return config ? (
      <div className={'flex items-center gap-x-2 truncate'}>
        <Image key={platform} src={config.imgSrc} alt={'platform'} width={16} height={16} />
        <span className={'text-sm truncate hidden sm:block'}>{adAccount.adsAccountName}</span>
      </div>
    ) : null;
  });
};

export const CustomDimensionsEmptyList = (props) => {
  return (
    <div
      className={
        'flex flex-col bg-gray-50 border border-neutral-2 p-4 rounded p-6 pb-9 justify-center items-center'
      }
    >
      <VariableIcon className={'w-16 h-16 text-neutral-3'} />
      <h1 className={'my-6 text-gray-750 text-lg'}>You haven't created any custom breakdown yet</h1>
      <Button size={'lg'} color={'secondary'} onClick={props.triggerAddButton}>
        Add custom breakdown
      </Button>
    </div>
  );
};
