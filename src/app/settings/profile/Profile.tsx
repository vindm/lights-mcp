'use client';
import React from 'react';
import { ProfileForm } from '#/src/app/settings/profile/ProfileForm';
import { IUserInfo, useUpdateUserMutation, useUserQuery } from '#/src/queries/useUserQuery';

export const Profile = React.memo((props) => {
  const { data: userInfo } = useUserQuery();

  const mutation = useUpdateUserMutation();
  const formHandler = (form: IUserInfo['user']) => {
    return mutation.mutateAsync(form);
  };

  return userInfo ? <ProfileForm userInfo={userInfo.user} onSubmit={formHandler} /> : null;
});
