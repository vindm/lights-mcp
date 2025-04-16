import React, { useEffect, useState } from 'react';
import { META_ACCOUNT_STATUSES } from '#/packages/ads-account/constants/metaAccountStatuses';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { formatValueFull } from '#/packages/model-field/utils/format/formatValueFull';
import { Button, Checkbox, RelativeTimeStamp, classNames } from '#/packages/ui';
import { WorkspaceAdAccountRequest } from '#/packages/workspace/types/WorkspaceAdAccountRequest';

export interface AdsAccountData {
  accountId: string;
  name: string;
  currency: string;

  amountSpent?: number;
  age?: number;
  accountStatus?: keyof typeof META_ACCOUNT_STATUSES;
}

export interface AdsAccountsTableProps {
  adAccounts: WorkspaceAdAccountRequest[];
  submit: (adAccounts: WorkspaceAdAccountRequest[]) => Promise<void>;
  setOpen: (open: boolean) => void;
  platform?: Platform;
}

const formatGoogleAdsAccountId = (accountId: string) => {
  return accountId?.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
};

export const AdsAccountsTable: React.FC<AdsAccountsTableProps> = ({
  adAccounts = [],
  submit,
  setOpen,
  platform
}) => {
  const isMeta = platform === Platform.META;
  const isGoogleAds = platform === Platform.GOOGLE_ADS;
  const columns = isMeta ? ['Name', 'Id', 'Status', 'Spent', 'Created'] : ['Name', 'Id'];
  const adAccountsList = isMeta
    ? adAccounts.sort((a, b) =>
        a?.amountSpent && b?.amountSpent ? (a?.amountSpent > b?.amountSpent ? -1 : 1) : 0
      )
    : adAccounts;

  const [allSelected, setAllSelected] = useState(!isMeta);
  const [selected, setSelected] = useState(
    adAccountsList.map((adAccount) => {
      if (!isMeta) {
        return true;
      }

      const { amountSpent, age, accountStatus } = adAccount;
      return (
        amountSpent &&
        age &&
        accountStatus &&
        amountSpent > 0 &&
        age > 0 &&
        !META_ACCOUNT_STATUSES[accountStatus].includes('Close')
      );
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
          {adAccountsList.map((adAccount: AdsAccountData, index) => {
            const ageNum = (adAccount?.age ?? 0) * 86400 * 1000;
            const finalAge = parseInt(ageNum.toFixed(0));
            const now = Date.now();
            const dateAge = new Date(now - finalAge);

            return (
              <div
                key={adAccount.accountId}
                className={
                  'flex items-center gap-x-4 p-2 my-px hover:bg-neutral-300 rounded cursor-pointer select-none'
                }
                data-ad-account-name={adAccount.name}
                onClick={() => handleCheckboxChange(index, !selected[index])}
              >
                <div className=''>
                  <Checkbox
                    isSelected={Boolean(selected[index])}
                    onChange={(isSelected) => handleCheckboxChange(index, isSelected)}
                  />
                </div>
                <div className='flex flex-1 text-sm min-w-32 sm:min-w-48'>{adAccount.name}</div>
                <div className='flex flex-1 text-sm min-w-32 text-gray-500'>
                  {isGoogleAds
                    ? formatGoogleAdsAccountId(adAccount.accountId)
                    : adAccount.accountId}
                </div>
                {isMeta && (
                  <>
                    <div className='flex flex-1 text-sm min-w-32 text-gray-500'>
                      {adAccount.accountStatus
                        ? META_ACCOUNT_STATUSES[adAccount.accountStatus]
                        : ''}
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
          color='primary'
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
