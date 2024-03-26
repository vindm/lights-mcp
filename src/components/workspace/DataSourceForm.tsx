import React, { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { classNames } from '#/packages/ui';
import { AdAccountGridController } from '#/src/components/adAccount/AdAccountGridController';

export function DataSourceForm(props) {
  const {
    watch,
    control,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({ defaultValues: { adAccounts: props.adAccounts } });

  useEffect(() => {
    const subscription = watch(() => handleSubmit(props.formHandler)());
    return () => subscription.unsubscribe();
  }, [handleSubmit, watch]);

  return (
    <form onSubmit={handleSubmit(props.formHandler)}>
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
    </form>
  );
}
