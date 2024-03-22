import { Button, Checkbox } from '#/packages/ui';
import { useEffect, useState } from 'react';
import { ControllerFieldState, ControllerRenderProps, FieldValues } from 'react-hook-form';

export interface AdAccount {
  accountId: string;
  name: string;
}

interface AdAccountsTableProps {
  adAccounts: AdAccount[];
  field: ControllerRenderProps<FieldValues, any>;
  fieldState: ControllerFieldState;
  accessToken?: string;
  setOpen: (open: boolean) => void;
}
export default function AdAccountsTable(props: AdAccountsTableProps) {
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
          {accounts.map((adAccount: AdAccount, index) => (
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
