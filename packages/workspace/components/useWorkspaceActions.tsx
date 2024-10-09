import { TrashIcon } from '@heroicons/react/24/outline';
import { MenuItems } from '#/packages/ui';
import { Workspace } from '#/packages/workspace/types/Workspace';
import { WorkspaceInvite } from '#/packages/workspace/types/WorkspaceInvite';
import { useSessionWorkspaceId } from '#/src/context/session/hooks/useWorkspace';

export const useWorkspaceActions = (props: {
  workspace?: Workspace;
  workspaceInvite?: WorkspaceInvite;
  onDelete: () => void;
}): MenuItems => {
  const { workspace, workspaceInvite, onDelete } = props;
  const currentWorkspaceId = useSessionWorkspaceId();

  return [
    workspaceInvite
      ? {
          id: 'leave',
          label: 'Reject invite',
          icon: TrashIcon,
          onClick: () => onDelete()
        }
      : {
          id: 'leave',
          label: 'Leave workspace',
          icon: TrashIcon,
          disabled: workspace?.id === currentWorkspaceId,
          buttonProps: {
            tip:
              workspace?.id === currentWorkspaceId
                ? {
                    content: `You can't leave Current workspace`,
                    positionStrategy: 'fixed'
                  }
                : null
          },
          onClick: () => onDelete()
        }
  ].filter(Boolean);
};
