'use client';
import React, { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { AvatarInitials, Button, FormField, TextInput, useWhyDidYouUpdate } from '#/packages/ui';
import { IUserInfo } from '#/src/queries/useUserQuery';
import { hashToId } from '#/src/utils/hashToId';

export const ProfileForm = (props: {
  userInfo: IUserInfo;
  onSubmit: (user: IUserInfo) => Promise<any>;
}) => {
  const { userInfo, onSubmit } = props;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, dirtyFields, touchedFields }
  } = useForm({
    defaultValues: useMemo(
      () => ({
        given_name: userInfo.given_name,
        family_name: userInfo.family_name,
        email: userInfo.email
      }),
      [userInfo]
    )
  });

  const isDirty = Object.keys(dirtyFields || {}).length > 0;

  return (
    <form
      className={
        'flex flex-0 w-full flex-col gap-y-4 mt-4 max-w-[500px] max-sm:max-w-full bg-primary-1 rounded p-4'
      }
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className={'flex flex-col gap-y-4 w-xl'}>
        <FormField label={'Picture'}>
          <AvatarInitials
            id={hashToId(userInfo?.sub)}
            size={'3xl'}
            name={[userInfo.given_name, userInfo.family_name].filter(Boolean).join(' ')}
            className={'rounded outline outline-white'}
          />
        </FormField>
        <div className={'flex flex-wrap  gap-4 max-sm:flex-col w-full'}>
          <FormField
            className={'flex-1'}
            label={'First name'}
            errors={[errors?.given_name ? 'Required' : '']}
          >
            <TextInput {...register('given_name', { required: true })} />
          </FormField>
          <FormField
            className={'flex-1'}
            label={'Last name'}
            errors={[errors?.family_name ? 'Required' : '']}
          >
            <TextInput {...register('family_name', { required: false })} />
          </FormField>
        </div>
        <FormField label={'Email'} className={'w-128'} errors={[errors?.email ? 'Required' : '']}>
          <TextInput
            type={'email'}
            {...register('email', { required: true })}
            disabled={false}
            readOnly
          />
        </FormField>
      </div>

      <div className={'flex w-full mt-4 justify-end'}>
        <Button
          color={'secondary'}
          size={'md'}
          type={'submit'}
          isLoading={isSubmitting}
          isDisabled={!isDirty}
        >
          {isSubmitting ? 'Saving...' : 'Save'}
        </Button>
      </div>
    </form>
  );
};
