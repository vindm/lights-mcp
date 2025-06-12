import {
  ArrowRightStartOnRectangleIcon,
  Cog6ToothIcon,
  TrashIcon
} from '@heroicons/react/24/outline';
import { MenuItems } from '#/packages/ui';
import { Workspace } from '#/packages/workspace/types/Workspace';
import { WorkspaceInvite } from '#/packages/workspace/types/WorkspaceInvite';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';

export const useWorkspaceActions = (props: {
  workspace?: Workspace;
  workspaceInvite?: WorkspaceInvite;
  onLeave: () => void;
  onRename: () => void;
  onDeleteWorkspace: () => void;
}): MenuItems => {
  const { workspace, workspaceInvite, onLeave, onRename, onDeleteWorkspace } = props;
  const currentWorkspaceId = useSessionWorkspaceId();

  return [
    {
      id: 'rename',
      label: 'Workspace settings',
      icon: Cog6ToothIcon,
      onClick: () => onRename()
    },
    workspaceInvite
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
