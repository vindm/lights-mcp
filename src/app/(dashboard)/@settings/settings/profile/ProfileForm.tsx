'use client';
import React, { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { AvatarInitials, Button, FormField, TextInput, hashToId } from '#/packages/ui';
import { IUserInfo } from '#/packages/user/queries/useUserQuery';
import { DeleteAccountSection } from './DeleteAccountSection';

export const ProfileForm = (props: {
  userInfo: IUserInfo['user'];
  onSubmit: (data: { firstName: string; lastName: string; email: string }) => Promise<any>;
}) => {
  const { userInfo, onSubmit } = props;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, dirtyFields }
  } = useForm({
    defaultValues: useMemo(
      () => ({
        firstName: userInfo.firstName,
        lastName: userInfo.lastName,
        email: userInfo.email
      }),
      [userInfo]
    )
  });

  const isDirty = Object.keys(dirtyFields || {}).length > 0;

  return (
    <>
      <form
        className={
          'flex flex-0 w-full flex-col gap-y-4 mt-4 max-w-[500px] max-sm:max-w-full bg-neutral-50 rounded p-4'
        }
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className={'flex flex-col gap-y-4 w-xl'}>
          <FormField label={'Picture'}>
            <AvatarInitials
              id={hashToId(userInfo?.id)}
              size={'3xl'}
              name={[userInfo.firstName, userInfo.lastName].filter(Boolean).join(' ')}
              picture={userInfo.profilePictureUrl}
              className={'rounded outline outline-white'}
            />
          </FormField>
          <div className={'flex flex-wrap  gap-4 max-sm:flex-col w-full'}>
            <FormField
              className={'flex-1'}
              label={'First name'}
              errors={[errors?.firstName ? 'Required' : '']}
            >
              <TextInput {...register('firstName', { required: true })} />
            </FormField>
            <FormField
              className={'flex-1'}
              label={'Last name'}
              errors={[errors?.lastName ? 'Required' : '']}
            >
              <TextInput {...register('lastName', { required: false })} />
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
            color={'primary'}
            size={'md'}
            type={'submit'}
            isLoading={isSubmitting}
            isDisabled={!isDirty}
          >
            {isSubmitting ? 'Saving...' : 'Save'}
          </Button>
        </div>
      </form>

      <DeleteAccountSection userInfo={userInfo} />
    </>
  );
};
