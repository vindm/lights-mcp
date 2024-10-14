import { PlusIcon } from '@heroicons/react/20/solid';
import React from 'react';
import { Controller } from 'react-hook-form';
import { Button, ButtonProps, classNames } from '#/packages/ui';
import { AdAccountSelect } from '#/src/components/filters/AdAccountSelect';
import { DimensionValueRuleFilters } from './DimensionValueRuleFilters';
import { RemoveFieldButton } from '../RemoveFieldButton';

export const DimensionValueRule = (props) => {
  const { name, index, control, watch, remove, setValue, required, resetField } = props;

  const watchAdAccount = watch(`${name}.adAccountId`);

  return (
    <div
      data-testid='dimension-value-rule'
      className={classNames(
        'flex group/rule relative items-start',
        'border-b border-gray-100 py-0.5',
        index === 0 ? 'border-t' : ''
      )}
    >
      <div className={'flex flex-1 group/rule relative items-start -my-[3px]'}>
        <div className={'flex flex-1 flex-col sm:flex-row items-start'}>
          <Controller
            name={`${name}.adAccountId`}
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <AdAccountSelect
                size={'sm'}
                weight={'ghost'}
                placeholder={'Select channel'}
                buttonProps={{
                  className: 'flex sm:w-1/3 py-[7px] font-medium [&>*]:leading-[14px]',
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
                size={'sm'}
                weight={'ghost'}
                disabled={!watchAdAccount}
                tip={!watchAdAccount && 'Please select a channel'}
                buttonProps={{
                  className: 'flex flex-1 py-2 -ml-px font-medium'
                }}
                adsAccountId={watchAdAccount}
                {...field}
              />
            )}
          />
        </div>
        {remove ? (
          <RemoveFieldButton
            aria-label={`Remove rule ${index}`}
            className={'sm:opacity-0 group-hover/rule:opacity-100 py-2 pl-2'}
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
