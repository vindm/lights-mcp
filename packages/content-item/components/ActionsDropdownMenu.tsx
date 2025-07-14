import { useContentItemDropMenuItems } from '#/packages/content-item/hooks/useContentItemDropMenuItems';
import { useExportToFile } from '#/packages/content-item/hooks/useExportToFile';
import { DropdownMenu } from '#/packages/ui';

export const ActionsDropdownMenu = (props) => {
  const {
    type,
    isFolder,
    id,
    published,
    publicKey,
    name,
    setDropOpened,
    undo,
    undoAvailable,
    duplicateContentItemMutate,
    setActionAndContentItem,
    ...rest
  } = props;

  const { exportToPdf, exportToCsv, exportToExcel } = useExportToFile({
    id,
    published,
    publicKey
  });

  const dropdownItemGroups = useContentItemDropMenuItems({
    type,
    isFolder,
    id,
    name,
    setDropOpened,
    undo,
    undoAvailable,
    duplicateContentItemMutate,
    exportToCsv,
    exportToExcel,
    exportToPdf,
    setActionAndContentItem
  });

  return <DropdownMenu {...rest} groups={dropdownItemGroups} />;
};

export default ActionsDropdownMenu;
