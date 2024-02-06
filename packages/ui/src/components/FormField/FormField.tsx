import React from 'react';

export interface FormFieldProps {
  id?: string;
  label: React.ReactNode;
  children: React.ReactNode;
  errors?: (string | null | undefined | false)[];
}

export const FormField: React.FC<FormFieldProps> = (props) => (
  <div className={'flex flex-col gap-y-1.5'}>
    <label htmlFor={props.id} className='block text-sm font-medium text-gray-900'>
      {props.label}
    </label>
    <div className='flex flex-col gap-y-1.5'>{props.children}</div>
    {props.errors?.filter(Boolean).map((msg, i) => (
      <div key={i} className='text-sm text-red-600'>
        {msg}
      </div>
    ))}
  </div>
);
