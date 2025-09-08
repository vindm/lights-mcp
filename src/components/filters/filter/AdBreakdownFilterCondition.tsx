import { TrashIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { Controller } from 'react-hook-form';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import type { AdBreakdownSpecsFilterCondition } from '#/packages/model/types/AdBreakdownModel';
import { Breakdown } from '#/packages/model-field';
import { Button, DropdownButtonProps, SelectOption, classNames } from '#/packages/ui';
import { STRING_COMPARISON } from '#/src/components/filters/filter/enums';
import {
  ComparisonOperatorControl,
  ConjunctionOperatorControl,
  PropertyControl,
  PropertyControlProps,
  ValueController
} from './controls';
import { validateValueController } from './validateValueController';

export const AdBreakdownFilterCondition: React.FC<{
  adsAccountIds?: AdsAccount['id'][];
  value: string;
  index: number;
  contentItemId?: string;
  control: any;
  resetField: any;
  watch: any;
  removeCondition: (index: number) => void;
  propertyControlProps?: Partial<PropertyControlProps>;
  onSubOpenChange?: (isOpen: boolean) => void;
  CustomPropertyControl?: React.ComponentType<{
    value: string;
    onChange: (value: string) => void;
  }>;
  setValue: any;
  customOperatorOptions?: SelectOption[];
  forceCrossplatform?: boolean;
}> = (props) => {
  const {
    value: propertyName,
    index,
    control,
    watch,
    resetField,
    adsAccountIds,
    removeCondition,
    onSubOpenChange,
    contentItemId,
    propertyControlProps,
    CustomPropertyControl,
    setValue,
    customOperatorOptions
  } = props;

  const conditions = watch('conditions') as AdBreakdownSpecsFilterCondition[];
  const operator = watch('operator');

  return (
    <div className={'flex flex-1 input-group items-center gap-x-2 max-w-full overflow-hidden'}>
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

      <Controller
        name={`conditions.${index}.propertyName`}
        rules={{ required: true }}
        control={control}
        render={({ field }) =>
          CustomPropertyControl ? (
            <CustomPropertyControl
              value={field.value}
              onChange={(e) => {
                resetField(`conditions.${index}.value`);
                resetField(`conditions.${index}.operator`);
                if (e === Breakdown.LANDING_PAGE) {
                  setValue(`conditions.${index}.operator`, STRING_COMPARISON.CONTAINS);
                }
                return field.onChange(e);
              }}
            />
          ) : (
            <PropertyControl
              value={field.value}
              adsAccountIds={adsAccountIds}
              buttonProps={propertyControlButtonProps}
              {...propertyControlProps}
              onChange={field.onChange}
              onOpenChange={onSubOpenChange}
            />
          )
        }
      />
      <Controller
        name={`conditions.${index}.operator`}
        control={control}
        rules={{ required: true }}
        render={({ field }) => (
          <ComparisonOperatorControl
            propertyName={propertyName}
            forceCrossPlatform={props.forceCrossplatform}
            adsAccountIds={adsAccountIds}
            buttonProps={operatorControlButtonProps}
            customOperatorOptions={customOperatorOptions}
            {...field}
            onChange={(value) => {
              if (
                [STRING_COMPARISON.IN, STRING_COMPARISON.NOT_IN].includes(value) !==
                [STRING_COMPARISON.IN, STRING_COMPARISON.NOT_IN].includes(field.value)
              ) {
                resetField(`conditions.${index}.value`);
              }
              field.onChange(value);
            }}
          />
        )}
      />

      <ValueController
        name={`conditions.${index}.value`}
        aria-label={`conditions.${index}.value`}
        control={control}
        rules={{
          required: 'Value is required',
          validate: (value: AdBreakdownSpecsFilterCondition['value']) =>
            validateValueController(value, conditions[index])
        }}
        propertyName={propertyName}
        adsAccountIds={adsAccountIds}
        contentItemId={contentItemId}
        data-testid={`select-filter-value-dropdown`}
        onOpenChange={onSubOpenChange}
        operator={conditions[index].operator}
        forceCrossPlatform={props.forceCrossplatform}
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
  'data-testid': `select-filter-type-dropdown`,
  flex: true,
  className: 'w-[180px] truncate'
};

const operatorControlButtonProps: Partial<DropdownButtonProps> = {
  'data-testid': `select-filter-condition-dropdown`,
  flex: true,
  className: 'w-[112px] shrink-0'
};
