import { TrashIcon } from '@heroicons/react/24/outline';
import { MenuItems } from '#/packages/ui';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { Workspace } from '#/src/types/Workspace';
import { WorkspaceInvite } from '#/src/types/workspaceInvite';

export const useWorkspaceActions = (props: {
  workspace?: Workspace;
  workspaceInvite?: WorkspaceInvite;
  onDelete: () => void;
}): MenuItems => {
  const { workspace, workspaceInvite, onDelete } = props;
  const [currentWorkspace] = useWorkspace();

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
          disabled: workspace?.id === currentWorkspace?.id,
          buttonProps: {
            tip:
              workspace?.id === currentWorkspace?.id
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
