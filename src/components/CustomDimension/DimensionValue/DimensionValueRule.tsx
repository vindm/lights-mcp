import React from 'react';
import { Button, classNames } from '#/packages/ui';
import { Controller } from 'react-hook-form';
import { PlusIcon } from '@heroicons/react/20/solid';
import { AdAccountSelect } from '#/src/components/filters/AdAccountSelect';
import { RemoveFieldButton } from '../RemoveFieldButton';
import { DimensionValueRuleFilters } from './DimensionValueRuleFilters';

export const DimensionValueRule = (props) => {
  const { name, index, control, watch, remove } = props;

  const watchAdAccount = watch(`${name}.adAccountId`);

  return (
    <div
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
                  className: 'flex sm:w-1/3 py-2 font-medium'
                }}
                withChevron={false}
                {...field}
              />
            )}
          />
          <Controller
            name={`${name}`}
            control={control}
            rules={{ required: true }}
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
            className={'sm:opacity-0 group-hover/rule:opacity-100 py-2 pl-2'}
            tip={{ content: 'Remove rule', place: 'left' }}
            onClick={() => remove(index)}
          />
        ) : null}
      </div>
    </div>
  );
};

export const AddRuleButton = (props) => (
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
