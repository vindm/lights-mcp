'use client';
import type { AuthUser } from 'aws-amplify/auth';
import React, { ReactNode, createContext, useState } from 'react';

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
  const [userId, setUserId] = useState<AuthUser['userId'] | null>(initialUserId || null);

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
