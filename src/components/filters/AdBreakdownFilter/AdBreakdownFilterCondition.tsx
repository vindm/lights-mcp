import React from 'react';
import { Controller } from 'react-hook-form';
import { TrashIcon } from '@heroicons/react/24/outline';
import { Button, classNames, DropdownButtonProps } from '#/packages/ui';
import type { AdsAccount } from '#/src/types/Workspace';
import type { AdBreakdownSpecsFilterCondition } from '#/src/types/AdBreakdownModel';
import {
  ComparisonOperatorControl,
  ConjunctionOperatorControl,
  PropertyControl,
  ValueControl
} from './controls';

export const AdBreakdownFilterCondition: React.FC<{
  adsAccountId?: AdsAccount['id'];
  value: string;
  index: number;
  control: any;
  watch: any;
  removeCondition: (index: number) => void;
  onSubOpenChange: (isOpen: boolean) => void;
}> = (props) => {
  const {
    value: propertyName,
    index,
    control,
    watch,
    adsAccountId,
    removeCondition,
    onSubOpenChange
  } = props;

  const conditions = watch('conditions') as AdBreakdownSpecsFilterCondition[];
  const operator = watch('operator');

  return (
    <div className={'flex input-group items-center gap-x-2'}>
      <div
        className={classNames(
          'shrink-0 text-right',
          conditions.length > 1 ? (operator === 'OR' ? 'w-[46px]' : 'w-[56px]') : 'w-[48px]'
        )}
      >
        {index === 0 ? (
          <span className={'text-xs font-medium leading-7 text-gray-700 '}>Where</span>
        ) : index === 1 ? (
          <Controller
            name='operator'
            control={control}
            render={({ field }) => <ConjunctionOperatorControl {...field} />}
          />
        ) : (
          <div className={'pr-0.5'}>
            <span className={'text-xs font-medium leading-7 text-gray-700'}>
              {operator.toLowerCase()}
            </span>
          </div>
        )}
      </div>

      <div className={'flex flex-1 items-center'}>
        <Controller
          name={`conditions.${index}.propertyName`}
          rules={{ required: true }}
          control={control}
          render={({ field }) => (
            <PropertyControl
              buttonProps={propertyControlButtonProps}
              adsAccountId={adsAccountId}
              value={field.value}
              onChange={field.onChange}
              onOpenChange={onSubOpenChange}
            />
          )}
        />
        <Controller
          name={`conditions.${index}.operator`}
          control={control}
          rules={{ required: true }}
          render={({ field }) => (
            <ComparisonOperatorControl
              propertyName={propertyName}
              buttonProps={{ flex: true, side: 'right', className: 'w-[132px] shrink-0 -ml-px' }}
              {...field}
            />
          )}
        />
      </div>

      <Controller
        name={`conditions.${index}.value`}
        control={control}
        rules={{ required: true }}
        render={({ field }) => (
          <ValueControl
            className={'w-[132px] shrink-0 grow-0 font-medium'}
            propertyName={propertyName}
            adsAccountId={adsAccountId}
            {...field}
          />
        )}
      />

      {conditions.length > 1 ? (
        <Button
          size={'xs'}
          weight={'ghost'}
          color={'neutral'}
          noBorder
          icon={TrashIcon}
          className={'text-gray-500'}
          onClick={() => removeCondition(index)}
        />
      ) : null}
    </div>
  );
};

const propertyControlButtonProps: Partial<DropdownButtonProps> = {
  flex: true,
  side: 'left',
  className: 'min-w-[132px] max-w-[198px] truncate'
};
