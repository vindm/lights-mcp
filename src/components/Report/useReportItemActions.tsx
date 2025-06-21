import {
  EyeIcon,
  EyeSlashIcon,
  InformationCircleIcon,
  Square2StackIcon
} from '@heroicons/react/24/outline';
import { useMemo, useState } from 'react';
import { BarChartIcon } from '#/packages/ui/src/icons/BarChartIcon';

enum ItemDropdownActions {
  VIEW_DETAILS = 'view-details',
  VIEW_BREAKDOWN = 'view-breakdown',
  COPY_TO_CLIPBOARD = 'copy-to-clipboard',
  EXCLUDE = 'exclude',
  EXCLUDE_OTHERS = 'exclude-others'
}

export const useReportItemActions = (props: {
  item: any;
  openMedia?: (item: any) => void;
  openData?: (item: any) => void;
  onCopyToClipboard?: (item: any) => void;
  onExclude?: (item: any) => void;
  onExcludeOthers?: (item: any) => void;
}) => {
  const { item, openMedia, openData, onExclude, onCopyToClipboard, onExcludeOthers } = props;

  const isSubReport = openData === openMedia;

  const [isOpen, setIsOpen] = useState(false);
  const items = useMemo(() => {
    return [
      openMedia || openData
        ? {
            id: ItemDropdownActions.VIEW_DETAILS,
            label: 'View creative',
            icon: InformationCircleIcon,
            onPress: () => {
              if (openMedia) {
                openMedia(item);
              } else {
                openData?.(item);
              }
              setIsOpen(false);
            }
          }
        : null,
      openData && !isSubReport
        ? {
            id: ItemDropdownActions.VIEW_BREAKDOWN,
            label: 'View breakdown',
            icon: BarChartIcon,
            onPress: () => {
              openData(item);
              setIsOpen(false);
            }
          }
        : null,
      onCopyToClipboard
        ? {
            id: ItemDropdownActions.COPY_TO_CLIPBOARD,
            label: 'Copy as image',
            icon: Square2StackIcon,
            onPress: () => {
              onCopyToClipboard(item);
              setIsOpen(false);
            }
          }
        : null,
      onExclude && !isSubReport
        ? {
            id: ItemDropdownActions.EXCLUDE,
            label: 'Hide this item',
            icon: EyeSlashIcon,
            onPress: () => {
              onExclude(item);
              setIsOpen(false);
            }
          }
        : null,
      onExcludeOthers && !isSubReport
        ? {
            id: ItemDropdownActions.EXCLUDE_OTHERS,
            label: 'Show only this item',
            icon: EyeIcon,
            onPress: () => {
              onExcludeOthers(item);
              setIsOpen(false);
            }
          }
        : null
    ].filter(Boolean);
  }, [item, openMedia, openData, onExclude, onCopyToClipboard, isSubReport, onExcludeOthers]);

  return {
    items,
    isOpen,
    setIsOpen
  };
};
