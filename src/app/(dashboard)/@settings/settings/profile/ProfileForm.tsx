'use client';
import React, { useCallback, useMemo, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { AvatarInitials, Button, FormField, TextInput, Tooltip, hashToId } from '#/packages/ui';
import { IUserInfo, useUserProfilePictureMutation } from '#/packages/user/queries/useUserQuery';
import { DeleteAccountSection } from './DeleteAccountSection';

export const ProfileForm = (props: {
  userInfo: IUserInfo['user'];
  onSubmit: (data: { firstName: string; lastName: string; email: string }) => Promise<any>;
}) => {
  const { userInfo, onSubmit } = props;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [profilePicturePreview, setProfilePicturePreview] = useState<string | null>(
    userInfo.profilePictureUrl || null
  );

  const { mutateAsync: uploadProfilePicture, isPending: isUploadingProfilePicture } =
    useUserProfilePictureMutation();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting, dirtyFields }
  } = useForm({
    defaultValues: useMemo(
      () => ({
        firstName: userInfo.firstName,
        lastName: userInfo.lastName,
        email: userInfo.email,
        profilePicture: null as File | null
      }),
      [userInfo]
    )
  });

  const profilePicture = watch('profilePicture');
  const isDirty = Object.keys(dirtyFields || {}).length > 0 || profilePicture !== null;

  const handleProfilePictureChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) {
        setValue('profilePicture', file);
        const reader = new FileReader();
        reader.onloadend = () => {
          setProfilePicturePreview(reader.result as string);
        };
        reader.readAsDataURL(file);
      }
    },
    [setValue]
  );

  const handleAvatarClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFormSubmit = useCallback(
    async (data: {
      firstName: string;
      lastName: string;
      email: string;
      profilePicture: File | null;
    }) => {
      if (data.profilePicture instanceof File) {
        await uploadProfilePicture(data.profilePicture);
      }

      return onSubmit({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email
      });
    },
    [onSubmit, uploadProfilePicture]
  );

  return (
    <>
      <form
        className={
          'flex flex-0 w-full flex-col gap-y-4 mt-4 max-w-[500px] max-sm:max-w-full bg-neutral-50 rounded p-4'
        }
        onSubmit={handleSubmit(handleFormSubmit)}
      >
        <div className={'flex flex-col gap-y-4 w-xl'}>
          <FormField label={'Picture'}>
            <input
              ref={fileInputRef}
              type='file'
              accept='image/png,image/jpeg,image/jpg,image/gif,image/svg+xml'
              onChange={handleProfilePictureChange}
              className='hidden'
            />
            <AvatarInitials
              id={hashToId(userInfo?.id)}
              size={'3xl'}
              name={[userInfo.firstName, userInfo.lastName].filter(Boolean).join(' ')}
              picture={profilePicturePreview}
              className={'rounded outline outline-white cursor-pointer'}
              onClick={handleAvatarClick}
              data-tooltip-id={'profile-picture-tooltip'}
            />
            <Tooltip
              id={'profile-picture-tooltip'}
              positionStrategy={'fixed'}
              content={'Change profile picture'}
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
            isLoading={isSubmitting || isUploadingProfilePicture}
            isDisabled={!isDirty}
          >
            {isSubmitting || isUploadingProfilePicture ? 'Saving...' : 'Save'}
          </Button>
        </div>
      </form>

      <DeleteAccountSection userInfo={userInfo} />
    </>
  );
};
