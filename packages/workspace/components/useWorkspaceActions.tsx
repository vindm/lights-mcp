import {
  ArrowRightStartOnRectangleIcon,
  Cog6ToothIcon,
  TrashIcon
} from '@heroicons/react/24/outline';
import { OrganizationWorkspace } from '#/packages/api/organization';
import { MenuItems } from '#/packages/ui';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';

export const useWorkspaceActions = (props: {
  workspace?: OrganizationWorkspace;
  onLeave: () => void;
  onRename: () => void;
  onDeleteWorkspace: () => void;
}): MenuItems => {
  const { workspace, onLeave, onRename, onDeleteWorkspace } = props;
  const currentWorkspaceId = useSessionWorkspaceId();

  return [
    {
      id: 'rename',
      label: 'Workspace settings',
      icon: Cog6ToothIcon,
      onClick: () => onRename()
    },
    workspace?.invite
      ? {
          id: 'leave',
          label: 'Reject invite',
          icon: TrashIcon,
          onClick: () => onLeave()
        }
      : {
          id: 'leave',
          label: 'Leave workspace',
          icon: ArrowRightStartOnRectangleIcon,
          disabled: workspace?.id === currentWorkspaceId,
          buttonProps: {
            tip:
              workspace?.id === currentWorkspaceId
                ? {
                    content: `You can't leave current workspace`,
                    positionStrategy: 'fixed'
                  }
                : null
          },
          onClick: () => onLeave()
        },
    {
      id: 'delete',
      label: 'Delete workspace',
      icon: TrashIcon,
      onClick: () => onDeleteWorkspace()
    }
  ].filter(Boolean) as MenuItems;
};
