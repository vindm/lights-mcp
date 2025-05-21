'use client';
import React from 'react';
import {
  IUserInfo,
  useUpdateUserMutation,
  useUserQuery
} from '#/packages/user/queries/useUserQuery';
import { ProfileForm } from './ProfileForm';

export const Profile = React.memo((props) => {
  const { data: userInfo } = useUserQuery();

  const mutation = useUpdateUserMutation();
  const formHandler = (form: IUserInfo['user']) => {
    return mutation.mutateAsync(form);
  };

  return userInfo ? <ProfileForm userInfo={userInfo.user} onSubmit={formHandler} /> : null;
});
