'use client';
import React from 'react';
import {
  Control,
  Controller,
  ControllerFieldState,
  ControllerRenderProps,
  FieldValues
} from 'react-hook-form';
import { useQuery } from '@tanstack/react-query';
import { Button, Loader, Modal } from '#/packages/ui';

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
      absoluteHeader={false}
      show={props.show}
      onClose={() => props.setOpen(false)}
      title={'Connect with Facebook'}
    >
      <div className=''>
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
  //const {invalid, isTouched, isDirty, error} = props.fieldState;
  const onChangeHandler = (adAccount: FacebookAdAccount) => {
    return () => {
      onChange(
        insertOrReplaceItem(
          value || [],
          {
            ...adAccount,
            accessToken: props.accessToken
          },
          (item: FacebookAdAccount) => item.type
        )
      );
      props.setOpen(false);
    };
  };
  return (
    <ul role='list' className='divide-y divide-gray-100'>
      <table className='min-w-full divide-y divide-gray-300'>
        <thead>
          <tr>
            <th
              scope='col'
              className='py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-0'
            >
              Name
            </th>
            <th scope='col' className='px-3 py-3.5 text-left text-sm font-semibold text-gray-900'>
              Id
            </th>
            <th scope='col' className='relative py-3.5 pl-3 pr-4 sm:pr-0'>
              <span className='sr-only'>Edit</span>
            </th>
          </tr>
        </thead>
        <tbody className='divide-y divide-gray-200'>
          {(props.adAccounts || []).map((adAccount: FacebookAdAccount) => (
            <tr key={adAccount.accountId}>
              <td className='whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-0'>
                {adAccount.name}
              </td>
              <td className='whitespace-nowrap px-3 py-4 text-sm text-gray-500'>
                {adAccount.accountId}
              </td>
              <td className='relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-0'>
                <Button type='button' color='default' onClick={onChangeHandler(adAccount)}>
                  Select
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </ul>
  );
}
