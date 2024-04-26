'use client';
import React, { useCallback, useMemo } from 'react';
import { FieldValues, useForm } from 'react-hook-form';
import { AvatarInitials, Button, FormField, TextInput, useWhyDidYouUpdate } from '#/packages/ui';
import { useUpdateUserMutation, useUserQuery } from '#/src/app/settings/members/content';
import { ProfileForm } from '#/src/app/settings/profile/ProfileForm';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { hashToId } from '#/src/utils/hashToId';

export const Profile = React.memo((props) => {
  const { data: userInfo } = useUserQuery();
  const mutation = useUpdateUserMutation();

  const formHandler = useCallback(
    (form: FieldValues) => {
      console.log(form);
      return mutation.mutateAsync(form);
    },
    [mutation]
  );

  return userInfo ? <ProfileForm userInfo={userInfo} onSubmit={formHandler} /> : null;
});
