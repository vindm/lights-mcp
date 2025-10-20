import { useCallback, useState } from 'react';
import {
  AdBreakdownSpecsFilter,
  AdBreakdownSpecsSegment,
  AdBreakdownSpecsSegmentLaunchDateWithin
} from '#/packages/model/types/AdBreakdownModel';
import { Dropdown, TextInput, classNames } from '#/packages/ui';
import { EmojiPicker } from '#/packages/ui/src/components/EmojiPicker';
import { AdBreakdownFilterForm } from '#/src/components/filters/filter/AdBreakdownFilterForm';
import { LOGICAL_OPERATOR, NUMERIC_COMPARISON } from '#/src/components/filters/filter/enums';
import { CategorizationReportTabEditLaunchDate } from './CategorizationReportTabEditLaunchDate';

export const CategorizationReportTabEdit = ({
  isOpen,
  setIsOpen,
  _isSubOpen,
  setIsSubOpen,
  adsAccountIds,
  icon,
  name,
  filters,
  segmentIndex,
  onSave,
  launchDateWithin: initialLaunchDateWithin
}: AdBreakdownSpecsSegment & {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  _isSubOpen: boolean;
  setIsSubOpen: (isSubOpen: boolean) => void;
  adsAccountIds: string[];
  segmentIndex: number;
  onSave: (segmentIndex: number, segment: AdBreakdownSpecsSegment) => void;
  launchDateWithin?: AdBreakdownSpecsSegmentLaunchDateWithin;
}) => {
  const [editingIcon, setEditingIcon] = useState(icon);
  const [editingName, setEditingName] = useState(name);
  const [launchDateWithin, setLaunchDateWithin] = useState<
    AdBreakdownSpecsSegmentLaunchDateWithin | undefined
  >(initialLaunchDateWithin);
  const [hiddenFilter, setHiddenFilter] = useState(!initialLaunchDateWithin);

  const handleApply = useCallback(
    (filter: AdBreakdownSpecsFilter) => {
      // const now = Number(new Date());
      // const diff =
      //   launchDate && CUSTOM_LAST_UNIT_MS[launchDate?.unit] * Number(launchDate?.n) * 1000;
      // const compareValue = now - (diff || 0);

      // const compareDate = format(compareValue, 'yyyy-MM-dd');

      onSave(segmentIndex, {
        icon: editingIcon,
        name: editingName,
        filters: [
          {
            ...filter,
            conditions: [
              ...filter.conditions.filter(
                (condition) =>
                  condition.value &&
                  !(
                    Array.isArray(condition?.value) && condition?.value?.every((value) => !value)
                  ) &&
                  condition.propertyName
              )
            ]
          }
        ],
        launchDateWithin
        // launchDate:   {
        //   propertyName: 'launchDate',
        //   operator: NUMERIC_COMPARISON.GREATER_THAN,
        //   value: compareDate
        // }
      });
      setIsOpen(false);
    },
    [onSave, segmentIndex, editingIcon, editingName, launchDateWithin, setIsOpen]
  );

  return (
    <Dropdown
      label={'Edit'}
      buttonProps={{
        size: 'xs',
        color: 'secondary',
        weight: 'inline'
      }}
      containerClassName={classNames(
        'absolute top-1 right-2  transition-opacity duration-300',
        isOpen ? 'opacity-100' : 'group-hover:opacity-100 opacity-0'
      )}
      buttonClassName='text-[11px] rounded-[9px]'
      open={isOpen}
      onOpenChange={setIsOpen}
    >
      <div className='p-4 max-w-[550px] min-w-[550px] w-[550px] flex flex-col gap-y-4'>
        <div className='flex flex-row gap-x-2'>
          <div className='flex items-center'>
            <EmojiPicker
              onSelect={(emoji) => {
                setEditingIcon(emoji);
              }}
              selected={editingIcon}
              buttonClassName='min-h-full h-7 text-center items-center justify-center [&>div]:text-center [&>div]:items-center [&>div]:justify-center [&>div]:translate-x-0.5 [&>div]:translate-y-px rounded-r-none'
              containerClassName='min-h-full text-center items-center justify-center'
            />
            <TextInput
              size='xs'
              placeholder='Segment title'
              value={editingName}
              onChange={(e) => setEditingName(e.target.value)}
              inputClassName='border-l-0 rounded-l-none'
            />
          </div>

          <CategorizationReportTabEditLaunchDate
            launchDateWithin={launchDateWithin}
            setLaunchDateWithin={setLaunchDateWithin}
            hiddenFilter={hiddenFilter}
            setHiddenFilter={setHiddenFilter}
          />
        </div>

        <AdBreakdownFilterForm
          value={filters[0]}
          adsAccountsIds={adsAccountIds}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          setIsSubOpen={setIsSubOpen}
          onChange={(filter) => {
            handleApply(filter);
          }}
          className='p-0'
          allowRemoveLastCondition={true}
          customDefaultValue={{
            operator: LOGICAL_OPERATOR.AND,
            conditions: [
              {
                propertyName: 'spend',
                operator: NUMERIC_COMPARISON.GREATER_THAN,
                value: ''
              }
            ]
          }}
        />
      </div>
    </Dropdown>
  );
};
