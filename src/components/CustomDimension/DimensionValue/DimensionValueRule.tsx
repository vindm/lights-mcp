import { PlusIcon } from '@heroicons/react/20/solid';
import React from 'react';
import { Controller } from 'react-hook-form';
import { Button, ButtonProps, classNames } from '#/packages/ui';
import { AdAccountSelect } from '#/src/components/filters/AdAccountSelect';
import { DimensionValueRuleFilters } from './DimensionValueRuleFilters';
import { RemoveFieldButton } from '../RemoveFieldButton';

export const DimensionValueRule = (props) => {
  const { name, index, control, watch, remove, setValue, required } = props;

  const watchAdAccounts = watch(`${name}.adAccountIds`);

  return (
    <div
      data-testid='dimension-value-rule'
      className={classNames(
        'flex group/rule relative items-start truncate',
        'border-b border-gray-100 py-0.5',
        index === 0 ? 'border-t' : ''
      )}
    >
      <div className={'flex flex-1 group/rule relative items-start -my-[3px] truncate'}>
        <div className={'flex flex-1 flex-col sm:flex-row items-start truncate'}>
          <Controller
            name={`${name}.adAccountIds`}
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <AdAccountSelect
                size={'md'}
                weight={'ghost'}
                color={'neutral'}
                placeholder={'Select channel'}
                containerClassName={'flex sm:w-1/3 truncate'}
                buttonProps={{
                  noBorder: true,
                  wFull: true,
                  className: 'font-medium truncate',
                  'data-testid': 'select-ad-account-dropdown'
                }}
                withChevron={false}
                {...field}
                onChange={(...args) => {
                  setValue(`${name}`, {});
                  field.onChange(...args);
                }}
              />
            )}
          />
          <Controller
            name={`${name}`}
            control={control}
            rules={
              required
                ? {
                    required: true,
                    validate: (value) => {
                      if (!value?.conditions?.length) {
                        return false;
                      }
                    }
                  }
                : { required: false }
            }
            render={({ field }) => (
              <DimensionValueRuleFilters
                size={'md'}
                weight={'ghost'}
                color={'neutral'}
                disabled={!watchAdAccounts?.length}
                tip={!watchAdAccounts?.length && 'Please select a channel'}
                containerClassName={'flex flex-1 -ml-px'}
                buttonProps={{
                  noBorder: true,
                  className: 'font-medium truncate'
                }}
                adAccountIds={watchAdAccounts}
                {...field}
              />
            )}
          />
        </div>
        {remove ? (
          <RemoveFieldButton
            aria-label={`Remove rule ${index}`}
            className={'sm:opacity-0 group-hover/rule:opacity-100 py-[7px] pl-2'}
            tip={{ content: 'Remove rule', place: 'left' }}
            onClick={() => remove(index)}
          />
        ) : null}
      </div>
    </div>
  );
};

export const AddRuleButton = (props: ButtonProps) => (
  <Button
    color={'tertiary'}
    size='sm'
    icon={PlusIcon}
    {...props}
    className={'sm:opacity-0 group-hover:opacity-100 transition-opacity'}
  >
    Add rule
  </Button>
);
