import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { Button, RelativeTimeStamp, Spinner, classNames } from '#/packages/ui';
import CheckIcon from '#/packages/ui/src/icons/CheckIcon';
import { getUpdateContentItemSpecsMutationQueryKey } from '../queries/useContentItemMutation';
import { getContentItemQueryKey } from '../queries/useContentItemQuery';
import { ContentItem } from '../types';
import { useReportContext } from './ReportContextProvider';
import { isFolderContentItem } from '../utils';

export const ContentItemExplicitSave = ({ contentItem }: { contentItem?: ContentItem }) => {
  const { noChangesMade, saveDataWithAnalytics, discardChanges, isDraft, isContentItemCreating } =
    useReportContext();
  const navigate = useRouter();

  const queryClient = useQueryClient();
  const isSaving = Boolean(
    queryClient.isMutating({
      mutationKey: getUpdateContentItemSpecsMutationQueryKey(contentItem?.id)
    })
  );
  const isSavingContentItem = queryClient.isMutating({
    mutationKey: getContentItemQueryKey(contentItem?.id)
  });

  if ((noChangesMade && !isDraft) || isFolderContentItem(contentItem)) {
    return isSavingContentItem || contentItem?.updatedAt !== contentItem?.createdAt ? (
      <div
        className={classNames(
          'relative flex flex-row items-center gap-x-2 h-8',
          !isDraft && 'border-r border-gray-200 pr-4 mr-2'
        )}
      >
        <span className='text-xs text-gray-500 font-medium cursor-default hidden sm:inline'>
          {isSavingContentItem ? (
            <div className={'flex items-center gap-x-1'}>
              <Spinner size={'xsmall'} /> Saving...
            </div>
          ) : contentItem?.updatedAt !== contentItem?.createdAt ? (
            <>
              Edited{' '}
              <RelativeTimeStamp
                time={Number(`${contentItem?.updatedAt}000`)}
                format={'helpers'}
                live
                suffix={'ago'}
              />
            </>
          ) : null}
        </span>
      </div>
    ) : null;
  }

  return (
    <div
      className={classNames(
        'relative flex flex-row items-center gap-x-2',
        !isDraft && 'border-r border-gray-200 pr-4 mr-2'
      )}
      data-userflow-id={'content-item-explicit-save'}
    >
      <Button
        color={isDraft ? 'primary' : 'neutral'}
        weight={isDraft ? 'outline' : 'ghost'}
        size='md'
        className={'hidden sm:flex'}
        onClick={() => (isDraft ? navigate.push('/') : discardChanges())}
      >
        {isDraft ? 'Discard' : 'Discard changes'}
      </Button>
      <Button
        icon={CheckIcon}
        color='primary'
        weight={isDraft ? 'solid' : 'outline'}
        size='md'
        className={'hidden sm:flex'}
        onClick={() => {
          saveDataWithAnalytics();
        }}
        isDisabled={isSaving || isContentItemCreating}
        isLoading={isSaving || isContentItemCreating}
      >
        {isSaving || isContentItemCreating ? 'Saving...' : isDraft ? 'Save report' : 'Save'}
      </Button>
    </div>
  );
};
