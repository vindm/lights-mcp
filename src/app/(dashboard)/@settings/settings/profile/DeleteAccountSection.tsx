'use client';

import { useFlag } from '@unleash/nextjs';
import { useState } from 'react';
import { IUserInfo } from '#/packages/user/queries/useUserQuery';
import { DeleteAccountModal } from './DeleteAccountModal';

export const DeleteAccountSection = (props: { userInfo: IUserInfo['user'] }) => {
  const { userInfo } = props;
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const deleteAccountEnabled = useFlag('superads.user.delete-account');

  if (!deleteAccountEnabled) {
    return null;
  }

  return (
    <>
      <div
        className={'flex flex-0 w-full flex-col gap-y-3 mt-4 max-w-[500px] max-sm:max-w-full py-4'}
      >
        <div className={'flex flex-col gap-y-1'}>
          <button
            type='button'
            onClick={() => setShowDeleteModal(true)}
            className={
              'text-left text-sm text-red-600 hover:text-red-700 transition-colors cursor-pointer'
            }
          >
            Delete my account
          </button>
          <p className={'text-xs text-gray-500'}>
            Permanently delete the account and remove access from all workspaces.
          </p>
        </div>
      </div>

      <DeleteAccountModal
        show={showDeleteModal}
        userInfo={userInfo}
        onClose={() => setShowDeleteModal(false)}
      />
    </>
  );
};
