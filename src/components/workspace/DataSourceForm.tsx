import React, { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { classNames } from '#/src/utils/classNames';
import { AdAccountGridController } from '#/src/components/adAccount/AdAccountGridController';

export function DataSourceForm(props) {
  const { label = 'Connect your Ad Accounts:' } = props;
  const {
    register,
    watch,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({ defaultValues: { adAccounts: props.adAccounts } });

  useEffect(() => {
    // TypeScript users
    const subscription = watch(() => handleSubmit(props.formHandler)());
    return () => subscription.unsubscribe();
  }, [handleSubmit, watch]);

  return (
    <form onSubmit={handleSubmit(props.formHandler)}>
      <label
        htmlFor='adAccounts'
        className='block mt-6 leading-6 text-md font-medium text-gray-750'
      >
        {label}
      </label>
      <div className='mt-4 rounded-md'>
        <Controller
          name='adAccounts'
          control={control}
          render={({ field }) => (
            <AdAccountGridController
              className={classNames(
                '',
                errors.adAccounts
                  ? 'text-red-900 ring-inset ring-red-300 placeholder:text-red-300 focus:ring-2 focus:ring-inset focus:ring-red-500 sm:text-sm'
                  : 'ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm'
              )}
              control={control}
              {...field}
            />
          )}
        />
      </div>
    </form>
  );
}
