import { PlusIcon } from '@heroicons/react/20/solid';
import React from 'react';
import { Controller } from 'react-hook-form';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { Button, ButtonProps, classNames } from '#/packages/ui';
import { AdAccountSelect } from '#/src/components/filters/AdAccountSelect';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { DimensionValueRuleFilters } from './DimensionValueRuleFilters';
import { RemoveFieldButton } from '../RemoveFieldButton';

export const DimensionValueRule = (props) => {
  const { name, index, control, watch, remove, setValue, required } = props;

  const [workspace] = useWorkspace();
  const adAccounts = workspace?.adsAccount;
  const watchAdAccounts = adAccounts
    // Currently muiti-account answer requests with Google are not supported
    ?.filter((adAccount) => adAccount.type !== Platform.GOOGLE_ADS)
    .map((adAccount) => adAccount.id);

  return (
    <div
      data-testid='dimension-value-rule'
      className={classNames(
        'flex group/rule relative items-start truncate',
        'border-b border-gray-100',
        index === 0 ? 'border-t' : ''
      )}
    >
      <div className={'flex flex-1 group/rule relative items-start  truncate'}>
        <div
          className={
            'flex flex-1 shrink-0 flex-col sm:flex-row items-start truncate overflow-hidden'
          }
        >
          <AdAccountSelect
            disabled
            size={'md'}
            color={'white'}
            containerClassName={'flex basis-1/3 shrink-0 truncate'}
            buttonProps={{
              wFull: true,
              className: 'font-medium truncate opacity-50',
              'data-testid': 'select-ad-account-dropdown',
              tip: {
                content: 'Ads from all accounts',
                place: 'top',
                positionStrategy: 'fixed'
              }
            }}
            value={watchAdAccounts}
            onChange={() => {
              return null;
            }}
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
                disabled={!watchAdAccounts?.length}
                tip={!watchAdAccounts?.length && 'Please select a channel'}
                containerClassName={'flex w-2/3 pl-2'}
                placeholder={'Add filters'}
                buttonProps={{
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
            className={'sm:opacity-0 group-hover/rule:opacity-100 py-[8px] pl-2'}
            tip={{ content: 'Remove rule', place: 'left', positionStrategy: 'fixed' }}
            onClick={() => remove(index)}
          />
        ) : null}
      </div>
    </div>
  );
};

export const AddRuleButton = (props: ButtonProps) => (
  <Button
    color={'white'}
    weight={'ghost'}
    size='sm'
    icon={PlusIcon}
    {...props}
    className={classNames(
      props.className,
      'sm:opacity-100 group-hover:opacity-100 transition-opacity'
    )}
  >
    Add rule
  </Button>
);
