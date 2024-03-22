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

export interface LinkedinAdAccount {
  accountId: string;
  accountStatus: string;
  name: string;
  type: string;
}

async function fetchAdAccounts(accessToken: string): Promise<LinkedinAdAccount[]> {
  try {
    const response = await fetch('/api/linkedin/rest/adAccounts?q=search', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Linkedin-Version': '202401'
      }
    });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const data = await response.json();
    console.log(data);
    return data.data.elements.map((account: any) => ({
      accountId: account.id,
      accountStatus: account.status,
      name: account.name,
      type: 'LINKEDIN'
    }));
  } catch (error) {
    console.error('Error fetching LinkedIn ad accounts:', error);
    throw error;
  }
}

interface ConnectWithLinkedinModalProps {
  show: boolean;
  setOpen: (open: boolean) => void;
  control: Control;
  accessToken?: string;
}

export function ConnectWithLinkedinModal(props: ConnectWithLinkedinModalProps) {
  const { isLoading, isSuccess, data } = useQuery<LinkedinAdAccount[]>({
    queryKey: ['fetchLinkedinAccounts', props.accessToken],
    queryFn: () => fetchAdAccounts(props.accessToken!)
  });

  return (
    <Modal
      size={'xl'}
      show={props.show}
      onClose={() => props.setOpen(false)}
      title={'Connect with Linkedin'}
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
  adAccounts: LinkedinAdAccount[];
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

  const handleButchCheckboxChange = (isSelected: boolean) => {
    setSelected(accounts.map(() => isSelected));
  };

  const handleCheckboxChange = (index: number, isSelected: boolean) => {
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
          {accounts.map((adAccount: LinkedinAdAccount, index) => (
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
