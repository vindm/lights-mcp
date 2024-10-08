import React, { useEffect, useState } from 'react';
import { FieldRenderFormat } from '#/packages/model-fields/types/ModelField';
import { Button, Checkbox, RelativeTimeStamp, classNames } from '#/packages/ui';
import { ConnectAdAccountRequest } from '#/src/api/workspace';
import { Platform } from '#/src/constants/Platform';
import { META_ACCOUNT_STATUSES } from '#/src/types/metaAccountStatuses';
import { formatValueFull } from '#/src/utils/format/formatValueFull';

export interface AdAccount {
  accountId: string;
  name: string;
  currency: string;

  amountSpent: number;
  age: number;
  accountStatus: keyof typeof META_ACCOUNT_STATUSES;
}

export interface AdAccountsTableProps {
  adAccounts: ConnectAdAccountRequest[];
  submit: (adAccounts: ConnectAdAccountRequest[]) => Promise<void>;
  setOpen: (open: boolean) => void;
  platform?: Platform;
}

export const AdAccountsTable: React.FC<AdAccountsTableProps> = ({
  adAccounts = [],
  submit,
  setOpen,
  platform
}) => {
  const isMeta = platform === Platform.META;
  const columns = isMeta ? ['Name', 'Id', 'Status', 'Spent', 'Created'] : ['Name', 'Id'];
  const adAccountsList = isMeta
    ? adAccounts.sort((a, b) => (a?.amountSpent > b?.amountSpent ? -1 : 1))
    : adAccounts;

  const [allSelected, setAllSelected] = useState(!isMeta);
  const [selected, setSelected] = useState(
    adAccountsList.map((adAccount) => {
      if (!isMeta) {
        return true;
      }

      const { amountSpent, age, accountStatus } = adAccount;
      return amountSpent > 0 && age > 0 && !META_ACCOUNT_STATUSES[accountStatus].includes('Close');
    })
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(false);

  const handleButchCheckboxChange = (isSelected: boolean) => {
    setSelected(adAccountsList.map(() => isSelected));
  };

  const handleCheckboxChange = (index: number, isSelected: boolean) => {
    setSelected((prev) => {
      const next = [...prev];

      next[index] = isSelected;

      return next;
    });
  };

  const handleSubmit = async () => {
    setError(false);
    setIsSubmitting(true);

    const value = adAccountsList.filter((acc, i) => selected[i]);

    try {
      await submit(value);
      setOpen(false);
    } catch (e) {
      setError(true);
    }

    setIsSubmitting(false);
  };

  useEffect(() => {
    setAllSelected(selected.every((isSelected) => isSelected));
  }, [selected]);

  return (
    <div>
      <div className='min-w-full sm:overflow-x-hidden overflow-x-auto sm:divide-y'>
        <div className={'flex items-center gap-x-4 p-2'}>
          <div>
            <Checkbox isSelected={allSelected} onChange={handleButchCheckboxChange} />
          </div>
          {columns.map((col) => (
            <div className={'flex flex-1'} key={`column-${col.toLowerCase()}`}>
              <span
                className={classNames(
                  'font-bold text-sm text-gray-700 min-w-32',
                  col === 'Name' && 'sm:min-w-48'
                )}
              >
                {col}
              </span>
            </div>
          ))}
        </div>
        <div>
          {adAccountsList.map((adAccount: AdAccount, index) => {
            const ageNum = adAccount.age * 86400 * 1000;
            const finalAge = parseInt(ageNum.toFixed(0));
            const now = Date.now();
            const dateAge = new Date(now - finalAge);

            return (
              <div
                key={adAccount.accountId}
                className={
                  'flex items-center gap-x-4 p-2 my-px hover:bg-neutral-3 rounded cursor-pointer select-none'
                }
                data-ad-account-name={adAccount.name}
                onClick={() => handleCheckboxChange(index, !selected[index])}
              >
                <div className=''>
                  <Checkbox
                    isSelected={selected[index]}
                    onChange={(isSelected) => handleCheckboxChange(index, isSelected)}
                  />
                </div>
                <div className='flex flex-1 text-sm min-w-32 sm:min-w-48'>{adAccount.name}</div>
                <div className='flex flex-1 text-sm min-w-32 text-gray-500'>
                  {adAccount.accountId}
                </div>
                {isMeta && (
                  <>
                    <div className='flex flex-1 text-sm min-w-32 text-gray-500'>
                      {META_ACCOUNT_STATUSES[adAccount.accountStatus]}
                    </div>
                    <div className='flex flex-1 text-sm min-w-32 text-gray-500'>
                      {formatValueFull(
                        adAccount.amountSpent,
                        FieldRenderFormat.MONEY,
                        adAccount.currency
                      )}
                    </div>
                    <div className='flex flex-1 text-sm min-w-32 text-gray-500'>
                      <RelativeTimeStamp time={dateAge} />
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className={'flex justify-between mt-4'}>
        <div>
          {error ? <p className={'text-red-700'}>Something went wrong. Please try again</p> : null}
        </div>
        <Button
          type='button'
          color='secondary'
          isDisabled={!selected.length}
          onClick={handleSubmit}
          isLoading={isSubmitting}
          data-test-id={'connect-accounts-submit'}
        >
          {isSubmitting ? 'Connecting...' : 'Connect'}
        </Button>
      </div>
    </div>
  );
};
