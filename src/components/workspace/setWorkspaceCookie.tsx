'use server';
import { cookies } from 'next/headers';

export const setWorkspaceCookie = (workspaceId) => {
  console.log('setWorkspaceCookie', workspaceId);
  cookies().set('workspaceId', workspaceId);
};
