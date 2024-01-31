'use client';
import React, { useEffect, useState } from 'react';
import { PaperAirplaneIcon } from '@heroicons/react/20/solid';
import { TrashIcon } from '@heroicons/react/24/outline';
import { Button, Spinner } from '#/packages/ui';
import { WorkspaceMember } from '#/src/types/WorkspaceMember';
import { useResendInvitation } from '#/src/api/invite';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { AddMemberModal } from '#/src/components/members/AddMemberModal';
import { DeleteMemberModal } from '#/src/components/members/DeleteMemberModal';
import { fetchUserAttributes, FetchUserAttributesOutput } from 'aws-amplify/auth';
import { useMembersQuery } from '#/src/queries/useMembersQuery';

export function PageContent() {
  const { data, isLoading, isSuccess } = useMembersQuery();
  const [addModal, setAddModal] = useState(false);
  const [userInfo, setUserInfo] = useState<FetchUserAttributesOutput>();

  useEffect(() => {
    fetchUserAttributes().then((value) => setUserInfo(value));
  }, []);

  return (
    <div>
      {addModal && <AddMemberModal onClose={() => setAddModal(false)} />}
      <PageHeader
        title={'Members'}
        subtitle={
          'Manage members and grant them access to create and edit analytics reports seamlessly'
        }
        actions={
          <Button size='md' color='secondary' onClick={() => setAddModal(true)}>
            Add member
          </Button>
        }
      />
      <div>
        {isLoading && <Spinner />}
        {isSuccess && (
          <table className='min-w-full divide-y divide-gray-300'>
            <thead>
              <tr>
                <th
                  scope='col'
                  className='py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-0'
                >
                  Name
                </th>
                {/*<th
                  scope='col'
                  className='px-3 py-3.5 text-left text-sm font-semibold text-gray-900'
                >
                  Access level
                </th>*/}
                <th
                  scope='col'
                  className='px-3 py-3.5 text-left text-sm font-semibold text-gray-900'
                >
                  Status
                </th>
                <th scope='col' className='relative py-3.5 pl-3 pr-4 sm:pr-0'>
                  <span className='sr-only'>Edit</span>
                </th>
              </tr>
            </thead>
            <tbody className='divide-y divide-gray-200'>
              {data.map((it) => (
                <RenderMemberItem userInfo={userInfo} key={it.memberId || it.inviteId} it={it} />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function RenderMemberItem(props: { it: WorkspaceMember; userInfo?: FetchUserAttributesOutput }) {
  const it = props.it;
  const userInfo = props.userInfo;
  const [resendInvite] = useResendInvitation(it.inviteId!);
  const [deleteModal, setDeleteModal] = useState(false);

  return (
    <>
      {deleteModal && <DeleteMemberModal member={it} onClose={() => setDeleteModal(false)} />}
      <tr key={it.memberId || it.inviteId}>
        <td className='whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-0'>
          {it.firstName && (
            <div>
              {it.firstName} {it.lastName}
            </div>
          )}
          <span className={it.firstName ? 'text-gray-500' : 'text-gray-900'}>{it.email}</span>
        </td>
        {/*<td className='whitespace-nowrap px-3 py-4 text-sm text-gray-500'>
                      {toHumanCase(it.role)}
                    </td>*/}
        <td className='whitespace-nowrap px-3 py-4 text-sm text-gray-500'>
          {it.accepted ? 'Accepted' : 'Not accepted'}
        </td>
        <td className='flex gap-1 relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-0'>
          {it.inviteId && it.userId != userInfo?.sub && (
            <Button
              isLoading={resendInvite.isPending}
              color={resendInvite.isError ? 'callout' : 'default'}
              onClick={() => resendInvite.mutateAsync()}
              icon={
                !resendInvite.isSuccess &&
                !resendInvite.isError &&
                !resendInvite.isPending &&
                PaperAirplaneIcon
              }
            >
              {resendInvite.isSuccess
                ? 'Sent!'
                : resendInvite.isError
                  ? 'Error'
                  : resendInvite.isPending
                    ? 'Sending...'
                    : 'Resend'}
            </Button>
          )}
          {it.userId != userInfo?.sub && (
            <Button color='default' onClick={() => setDeleteModal(true)} icon={TrashIcon}>
              Remove
            </Button>
          )}
        </td>
      </tr>
    </>
  );
}
