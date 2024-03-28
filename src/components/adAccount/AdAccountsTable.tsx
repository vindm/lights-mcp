import React, { useEffect, useState } from 'react';
import { Button, Checkbox } from '#/packages/ui';
import { ConnectAdAccountRequest } from '#/src/api/workspace';

export interface AdAccount {
  accountId: string;
  name: string;
}

export interface AdAccountsTableProps {
  adAccounts: ConnectAdAccountRequest[];
  submit: (adAccounts: ConnectAdAccountRequest[]) => Promise<void>;
  setOpen: (open: boolean) => void;
}

export const AdAccountsTable: React.FC<AdAccountsTableProps> = (props) => {
  const { adAccounts = [], submit, setOpen } = props;

  const [allSelected, setAllSelected] = useState(true);
  const [selected, setSelected] = useState(adAccounts.map(() => true));

  const handleButchCheckboxChange = (isSelected: boolean) => {
    setSelected(adAccounts.map(() => isSelected));
  };

  const handleCheckboxChange = (index: number, isSelected: boolean) => {
    setSelected((prev) => {
      const next = [...prev];

      next[index] = isSelected;

      return next;
    });
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async () => {
    setError(false);
    setIsSubmitting(true);

    const value = adAccounts.filter((acc, i) => selected[i]);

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
      <div className='min-w-full divide-y'>
        <div className={'flex items-center gap-x-4 p-2'}>
          <div className=''>
            <Checkbox isSelected={allSelected} onChange={handleButchCheckboxChange} />
          </div>
          <div className={'flex flex-1'}>
            <span className={'font-bold text-sm text-gray-700'}>Name</span>
          </div>
          <div className={'flex flex-1'}>
            <span className={'font-bold text-sm text-gray-700'}>Id</span>
          </div>
        </div>
        <div className=''>
          {adAccounts.map((adAccount: AdAccount, index) => (
            <div
              key={adAccount.accountId}
              className={
                'flex items-center gap-x-4 p-2 my-px hover:bg-neutral-3 rounded cursor-pointer select-none'
              }
              onClick={() => handleCheckboxChange(index, !selected[index])}
            >
              <div className=''>
                <Checkbox
                  isSelected={selected[index]}
                  onChange={(isSelected) => handleCheckboxChange(index, isSelected)}
                />
              </div>
              <div className='flex flex-1 text-sm'>{adAccount.name}</div>
              <div className='flex flex-1 text-sm text-gray-500'>{adAccount.accountId}</div>
            </div>
          ))}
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
