import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { isFolderContentItem, isReportContentItem } from '#/packages/content-item/utils/type';
import { pluralize } from '#/packages/ui';

export const useAmountOfFoldersAndReports = ({
  children,
  publicChildren
}: {
  children?: string[];
  publicChildren?: ContentItem[];
}): string | null => {
  const { contentItemsMap: loadedContentItems } = useContentItems({});
  const finalChildren = publicChildren || children?.map((id) => loadedContentItems.get(id));

  if (!finalChildren || finalChildren?.length === 0) {
    return null;
  }

  const amountOfChildren = finalChildren.reduce(
    (acc, contentItem) => {
      if (contentItem) {
        if (isFolderContentItem(contentItem)) {
          acc.folders++;
        } else if (isReportContentItem(contentItem)) {
          acc.reports++;
        }
      }

      return acc;
    },
    { reports: 0, folders: 0 }
  );

  const amountOfChildrenResult = [
    amountOfChildren.folders > 0
      ? `${amountOfChildren.folders} ${pluralize(amountOfChildren.folders, 'board')}`
      : null,
    amountOfChildren.reports > 0
      ? `${amountOfChildren.reports} ${pluralize(amountOfChildren.reports, 'report')}`
      : null
  ]
    .filter(Boolean)
    .join(', ');

  return amountOfChildrenResult || null;
};
