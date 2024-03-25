import { ArrowTopRightOnSquareIcon, InformationCircleIcon } from '@heroicons/react/24/outline';
import React, { useState } from 'react';
import { Loader, Modal } from '#/packages/ui';
import { useGetAdAccountsImportStatus } from '#/src/api/workspace';
import { ActionButton } from '#/src/components/ActionButton';
import { useAdAccountsQuery } from '#/src/queries/useAdAccountsQuery';
import { usePromotedPagesQuery } from '#/src/queries/usePromotedPagesQuery';
import { AdsAccount } from '#/src/types/Workspace';
import { AdAccountEmptyList } from './AdAccountEmptyList';
import { AdAccountListItem } from './AdAccountListItem';

export const AdAccountList = (props) => {
  const { withAddBtn } = props;
  const { data, isLoading } = useAdAccountsQuery();

  const workAdAccountImportQuery = useGetAdAccountsImportStatus();
  const [pageModal, setPageModal] = useState<AdsAccount['id'] | undefined>();

  return isLoading || !data ? (
    <div className={'flex flex-col gap-y-2'}>
      <AdAccountListItem />
      <AdAccountListItem />
    </div>
  ) : data.length > 0 ? (
    <div>
      {pageModal ? (
        <PromotedPagesModal accountId={pageModal} onClose={() => setPageModal(undefined)} />
      ) : null}
      <div className={'flex flex-col gap-y-2'}>
        {data?.map((adAccount) => (
          <AdAccountListItem
            key={adAccount.id}
            adAccount={adAccount}
            importResult={
              workAdAccountImportQuery.data?.find((acc) => adAccount.id === acc.id)?.importResult
            }
            onSelect={setPageModal}
          />
        ))}
      </div>
      <div className={'p-4 flex items-center text-center justify-center gap-1'}>
        <InformationCircleIcon className={'w-4 h-4 text-gray-500'} />
        <p className={'text-xs text-gray-500'}>
          It can take up to 48 hours for the initial import of Facebook & Instagram data.
        </p>
      </div>
    </div>
  ) : (
    <AdAccountEmptyList withAddBtn={withAddBtn} />
  );
};

const PromotedPagesModal: React.FC<{
  accountId: AdsAccount['id'];
  onClose: () => void;
}> = (props) => {
  const { isLoading, data } = usePromotedPagesQuery(props.accountId);

  return (
    <Modal show={true} onClose={props.onClose} title={'Connected Facebook pages'}>
      {isLoading && (
        <div className={'my-5 py-px'}>
          <Loader />
        </div>
      )}
      <div className={'flex flex-col gap-y-2'}>
        {data?.map((it) => (
          <ActionButton
            key={it.pageId}
            label={it.pageName}
            message={it.pageId}
            icon={ArrowTopRightOnSquareIcon}
            href={it.link}
            target='_blank'
          />
        ))}
      </div>
    </Modal>
  );
};
