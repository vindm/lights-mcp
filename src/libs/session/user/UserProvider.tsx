'use client';
import type { AuthUser } from 'aws-amplify/auth';
import cookie from 'js-cookie';
import React, { ReactNode, createContext, useState } from 'react';

import { userIdCookieName } from '#/src/libs/session/consts';

interface UserContextType {
  userId: AuthUser['userId'] | null;
  setUserId: (userId: AuthUser['userId'] | null) => void;
}

export const UserContext = createContext<UserContextType>({
  userId: null,
  setUserId: (userId) => {
    // eslint-disable-next-line no-console
    console.log(userId);
  }
});

export type UserProviderProps = {
  children: ReactNode | ReactNode[];
  userId: AuthUser['userId'] | null;
};

export const UserProvider: React.FC<UserProviderProps> = (props) => {
  const { userId: initialUserId, children } = props;

  const [userId, _setUserId] = useState<AuthUser['userId'] | null>(initialUserId || null);

  const setUserId = (userId: AuthUser['userId'] | null) => {
    _setUserId(userId);

    if (userId) {
      cookie.set(userIdCookieName, userId);
    } else {
      cookie.remove(userIdCookieName);
    }
  };

  return (
    <UserContext.Provider
      value={{
        userId,
        setUserId
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
