import { TrashIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { Controller } from 'react-hook-form';
import { Button, DropdownButtonProps, classNames } from '#/packages/ui';
import type {
  AdBreakdownSpecs,
  AdBreakdownSpecsFilterCondition
} from '#/src/types/AdBreakdownModel';
import { AdsAccount } from '#/src/types/AdsAccount';
import {
  ComparisonOperatorControl,
  ConjunctionOperatorControl,
  PropertyControl,
  ValueController
} from './controls';
import { validateValueController } from './validateValueController';

export const AdBreakdownFilterCondition: React.FC<{
  adsAccountId?: AdsAccount['id'];
  value: string;
  index: number;
  specs: AdBreakdownSpecs;
  contentItemId: string;
  control: any;
  watch: any;
  removeCondition: (index: number) => void;
  onSubOpenChange?: (isOpen: boolean) => void;
}> = (props) => {
  const {
    value: propertyName,
    index,
    control,
    watch,
    adsAccountId,
    removeCondition,
    onSubOpenChange,
    specs,
    contentItemId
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
              buttonProps={{
                'data-testid': `select-filter-type-dropdown`,
                ...propertyControlButtonProps
              }}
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
              adsAccountId={adsAccountId}
              buttonProps={{
                'data-testid': `select-filter-condition-dropdown`,
                flex: true,
                side: 'right',
                className: 'w-[132px] shrink-0 -ml-px'
              }}
              {...field}
            />
          )}
        />
      </div>

      <ValueController
        name={`conditions.${index}.value`}
        control={control}
        // required, and check if condition is IN, value should be an array or string. if condition is not IN, value should be a string and not array
        rules={{
          required: 'Value is required',
          validate: (value: AdBreakdownSpecsFilterCondition['value']) =>
            validateValueController(value, conditions[index])
        }}
        propertyName={propertyName}
        adsAccountId={adsAccountId}
        contentItemId={contentItemId}
        data-testid={`select-filter-value-dropdown`}
        specs={specs}
        onOpenChange={onSubOpenChange}
        operator={conditions[index].operator}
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
