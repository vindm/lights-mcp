import { AuthUserAttributes } from '@aws-amplify/auth/src/types';
import { useMutation, useQuery } from '@tanstack/react-query';
import {
  FetchUserAttributesOutput,
  UserAttributeKey,
  fetchUserAttributes,
  updateUserAttributes
} from 'aws-amplify/auth';

export type IUserInfo = FetchUserAttributesOutput;
export const useUserQuery = () =>
  useQuery<IUserInfo>({
    queryKey: ['current-user'],
    queryFn: () => fetchUserAttributes()
  });
export const useUpdateUserMutation = () =>
  useMutation({
    mutationKey: ['current-user'],
    mutationFn: async (uuserInfo: AuthUserAttributes<UserAttributeKey>) => {
      const res = await updateUserAttributes({
        userAttributes: uuserInfo
      });

      return res;
    }
  });
