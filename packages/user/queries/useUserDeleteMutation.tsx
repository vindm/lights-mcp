import { useMutation } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import httpClient from '#/src/libs/api/backendHttpClient';

export const getUseUserDeleteMutationUrl = () => '/user/me';

export const useUserDeleteMutation = () => {
  return useMutation({
    mutationFn: () => httpClient.del(getUseUserDeleteMutationUrl()),
    onSuccess: () => {
      window.location.replace('/logout');
    },
    onError: () => {
      toast.error('Failed to delete account. Please try again.');
    }
  });
};
