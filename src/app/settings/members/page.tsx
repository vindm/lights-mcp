'use client';
import React, { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Auth } from 'aws-amplify';
import { ExclamationCircleIcon, PaperAirplaneIcon } from '@heroicons/react/20/solid';
import { TrashIcon } from '@heroicons/react/24/outline';
import { classNames } from '#/src/utils/classNames';
import { WorkspaceMember } from '#/src/types/WorkspaceMember';
import { useGetMembers } from '#/src/api/workspace';
import {
  useDeleteInvitationOrMember,
  useInviteMember,
  useResendInvitation
} from '#/src/api/invite';
import Button from '#/src/components/Button';
import Spinner from '#/src/components/Spinner';
import { Modal } from '#/src/components/Modal';
import { TextInput } from '#/src/components/TextInput';
import { PageHeader } from '#/src/components/Page/PageHeader';

export default function Page() {
  const { data, isLoading, isSuccess } = useGetMembers();
  const [addModal, setAddModal] = useState(false);
  const [userInfo, setUserInfo] = useState<any>();

  useEffect(() => {
    Auth.currentUserInfo().then((value) => setUserInfo(value));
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
          <Button size='md' color='primary' onClick={() => setAddModal(true)}>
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

function RenderMemberItem(props: { it: WorkspaceMember; userInfo?: any }) {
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
          {it.inviteId && it.userId != userInfo?.attributes?.sub && (
            <Button
              isLoading={resendInvite.isLoading}
              color={resendInvite.isError ? 'callout' : 'default'}
              onClick={() => resendInvite.mutateAsync()}
              icon={
                !resendInvite.isSuccess &&
                !resendInvite.isError &&
                !resendInvite.isLoading &&
                PaperAirplaneIcon
              }
            >
              {resendInvite.isSuccess
                ? 'Sent!'
                : resendInvite.isError
                  ? 'Error'
                  : resendInvite.isLoading
                    ? 'Sending...'
                    : 'Resend'}
            </Button>
          )}
          {it.userId != userInfo?.attributes?.sub && (
            <Button color='default' onClick={() => setDeleteModal(true)} icon={TrashIcon}>
              Remove
            </Button>
          )}
        </td>
      </tr>
    </>
  );
}

function toHumanCase(word: string) {
  const firstLetter = word.charAt(0);
  const firstLetterCap = firstLetter.toUpperCase();
  const remainingLetters = word.slice(1);
  return firstLetterCap + remainingLetters.toLowerCase();
}

function AddMemberModal(props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({});

  const inviteMember = useInviteMember();
  const formHandler = useCallback((form: any) => {
    return inviteMember.mutateAsync(form).then(props.onClose);
  }, []);
  return (
    <Modal absoluteHeader={false} title={'Add member'} show={true} onClose={props.onClose}>
      <form onSubmit={handleSubmit(formHandler)}>
        <label htmlFor='email' className='block text-sm font-medium leading-6 text-gray-900'>
          Email:
        </label>
        <div className='relative mt-2 rounded-md shadow-sm'>
          <TextInput
            type='text'
            id='email'
            className={classNames(
              'w-full rounded-md border-0 py-1.5 pr-10 ring-1 sm:leading-6',
              errors.name
                ? 'text-red-900 ring-inset ring-red-300 placeholder:text-red-300 focus:ring-2 focus:ring-inset focus:ring-red-500 sm:text-sm'
                : 'ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm'
            )}
            placeholder='E.g. john.doe@warnergroup.com'
            aria-invalid='true'
            aria-describedby='email-error'
            {...register('email', { required: true })}
          />
          {errors.email && (
            <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3'>
              <ExclamationCircleIcon className='h-5 w-5 text-red-500' aria-hidden='true' />
            </div>
          )}
        </div>
        {/*
        <label htmlFor='role' className='block mt-3 text-sm font-medium leading-6 text-gray-900'>
          Role:
        </label>
        We don't need roles for now
        <div className='relative mt-2 rounded-md shadow-sm'>
          <select
            id='role'
            className={classNames(
              'w-full rounded-md border-0 py-1.5 pr-10 ring-1 sm:leading-6',
              errors.name
                ? 'text-red-900 ring-inset ring-red-300 placeholder:text-red-300 focus:ring-2 focus:ring-inset focus:ring-red-500 sm:text-sm'
                : 'ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm'
            )}
            placeholder='E.g. john.doe@warnergroup.com'
            aria-invalid='true'
            aria-describedby='email-error'
            {...register('role', { required: true })}
          >
            <option value='ADMIN'>Admin</option>
            <option value='COLLABORATOR'>Collaborator</option>
          </select>
          {errors.role && (
            <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3'>
              <ExclamationCircleIcon className='h-5 w-5 text-red-500' aria-hidden='true' />
            </div>
          )}
        </div>
        */}
        <div className={'flex justify-end'}>
          <Button
            size='xl'
            color='primary'
            isLoading={isSubmitting}
            flex={true}
            justify={'center'}
            className='mt-4'
            type='submit'
            icon={PaperAirplaneIcon}
          >
            {isSubmitting ? 'Inviting...' : 'Invite'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

function DeleteMemberModal(props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({});

  const deleteHandler = useDeleteInvitationOrMember(props.member);
  const formHandler = useCallback((form: any) => {
    return deleteHandler.mutateAsync(form).then(props.onClose);
  }, []);
  return (
    <Modal show={true} onClose={props.onClose}>
      <h3>Are you sure you want to delete {props.member.email}?</h3>

      <form onSubmit={handleSubmit(formHandler)}>
        <div className='flex justify-between mt-4 gap-2'>
          <Button
            size='md'
            color='primary'
            isLoading={isSubmitting}
            className='w-1/2'
            type='submit'
          >
            {isSubmitting ? 'Delete...' : 'Delete'}
          </Button>
          <Button size='md' color='default' className='w-1/2' type='button' onClick={props.onClose}>
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  );
}
