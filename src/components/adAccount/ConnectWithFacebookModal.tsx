'use client';
import React, { useEffect, useState } from 'react';
import {
  Control,
  Controller,
  ControllerFieldState,
  ControllerRenderProps,
  FieldValues
} from 'react-hook-form';
import { useQuery } from '@tanstack/react-query';
import { Button, Checkbox, Loader, Modal } from '#/packages/ui';

declare let FB: any;

export interface FacebookAdAccount {
  accountId: string;
  accountStatus: string;
  age: number;
  amountSpent: number;
  business: string;
  businessName: string;
  name: string;
  type: string;
}

function fetchAdAccounts(): Promise<{ data: FacebookAdAccount[] }> {
  return new Promise((resolve, reject) =>
    FB.api(
      '/me/adaccounts?fields=account_id,account_status,age,amount_spent,name',
      (response: any) => {
        console.log(response);
        if (response.error) {
          reject(response.error);
        }
        resolve(
          response.data.map((data: any) => ({
            accountId: data.account_id,
            accountStatus: data.account_status,
            age: data.age,
            amountSpent: data.amount_spent,
            business: data.business,
            businessName: data.business_name,
            name: data.name,
            type: 'META'
          }))
        );
      }
    )
  );
}

interface ConnectWithFacebookModalProps {
  show: boolean;
  setOpen: (open: boolean) => void;
  control: Control;
  accessToken?: string;
}

export function ConnectWithFacebookModal(props: ConnectWithFacebookModalProps) {
  const { isLoading, isSuccess, data } = useQuery({
    queryKey: ['fetchFacebookPages'],
    queryFn: fetchAdAccounts
  });

  return (
    <Modal
      size={'xl'}
      show={props.show}
      onClose={() => props.setOpen(false)}
      title={'Connect with Facebook'}
      subtitle={'Choose accounts you want Superads to access.'}
    >
      <div className='mt-2'>
        {isLoading && (
          <div className={'flex justify-center items-center p-6'}>
            <Loader />
          </div>
        )}
        {isSuccess && (
          <Controller
            render={({ field, fieldState }) => (
              <AdAccountsTable
                adAccounts={data}
                setOpen={props.setOpen}
                accessToken={props.accessToken}
                field={field}
                fieldState={fieldState}
              />
            )}
            name='adAccounts'
            control={props.control}
            rules={{
              validate: (value) => value?.length > 0 || 'Please select at least one ad account'
            }}
          />
        )}
      </div>
    </Modal>
  );
}

function insertOrReplaceItem<V>(list: V[], newItem: V, idMapper: (v: V) => any): V[] {
  const newList = [...list];
  const index = newList.findIndex((item) => idMapper(item) === idMapper(newItem));

  if (index === -1) {
    // Item doesn't exist in the list, so insert it
    newList.push(newItem);
  } else {
    // Item already exists in the list, so replace it
    newList[index] = newItem;
  }
  return newList;
}

interface AdAccountsTableProps {
  adAccounts: FacebookAdAccount[];
  field: ControllerRenderProps<FieldValues, any>;
  fieldState: ControllerFieldState;
  accessToken?: string;
  setOpen: (open: boolean) => void;
}
function AdAccountsTable(props: AdAccountsTableProps) {
  const { onChange, value /*, onBlur, name, ref*/ } = props.field;

  const accounts = props.adAccounts || [];
  const [allSelected, setAllSelected] = useState(true);
  const [selected, setSelected] = useState(accounts.map(() => true));

  const handleButchCheckboxChange = (isSelected) => {
    setSelected(accounts.map(() => isSelected));
  };

  const handleCheckboxChange = (index, isSelected) => {
    setSelected((prev) => {
      const next = [...prev];

      next[index] = isSelected;

      return next;
    });
  };

  const handleSubmit = () => {
    const value = accounts
      .filter((acc, i) => selected[i])
      .map((acc) => ({
        ...acc,
        accessToken: props.accessToken
      }));

    onChange(value);
    props.setOpen(false);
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
          {accounts.map((adAccount: FacebookAdAccount, index) => (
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
      <div className={'flex justify-end mt-4'}>
        <Button type='button' color='secondary' onClick={handleSubmit}>
          Connect
        </Button>
      </div>
    </div>
  );
}
