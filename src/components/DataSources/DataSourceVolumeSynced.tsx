import { CheckCircleIcon } from '@heroicons/react/24/outline';
import { differenceInMonths, format, parseISO } from 'date-fns';
import React from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Skeleton } from '#/packages/ui';
import { ReauthenticateButton } from './DataSourceExpired';

const getMonthsDifference = (currentSyncDate?: string, initialEndDate?: string) => {
  if (!currentSyncDate || !initialEndDate) return;

  const startDate = parseISO(currentSyncDate);
  const endDate = parseISO(initialEndDate);

  const monthsDifference = differenceInMonths(endDate, startDate);

  return monthsDifference;
};

export const DataSourceVolumeSynced: React.FC<{
  importResult?: AdsAccount['importResult'];
  adAccount?: AdsAccount;
}> = ({ importResult, adAccount }) => {
  const { currentSyncDate, completed, initialEndDate } = importResult || {};
  const monthsDifference = getMonthsDifference(currentSyncDate, initialEndDate);
  const syncStartDate = currentSyncDate ? parseISO(currentSyncDate) : undefined;
  const formattedSyncStartDateDate = syncStartDate
    ? format(syncStartDate, 'MMM d, yyyy')
    : undefined;

  const dataSyncStartShown =
    (completed && formattedSyncStartDateDate) || (monthsDifference && monthsDifference >= 12);

  return (
    <Skeleton active={!importResult}>
      <div className={'flex flex-1 gap-2.5 items-center justify-start relative'}>
        {adAccount?.expiredSession ? (
          <ReauthenticateButton adAccountId={adAccount?.id} className='md:ml-2' />
        ) : dataSyncStartShown || monthsDifference ? (
          <>
            <CheckCircleIcon className={'w-5 h-5 text-primary-500'} />
            <span className='text-xs font-medium text-gray-800'>
              {dataSyncStartShown
                ? `Data since ${formattedSyncStartDateDate} synced`
                : `${monthsDifference} months of data ready`}
            </span>
          </>
        ) : (
          <span className='text-xs font-medium text-gray-500'>No data synced yet</span>
        )}
      </div>
    </Skeleton>
  );
};
