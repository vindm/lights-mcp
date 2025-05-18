import { useFlag } from '@unleash/nextjs';
import { useComponentInitialized } from '#/packages/ui';
import { useUserWorkspaces } from '#/packages/workspace/hooks/useUserWorkspaces';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';

export const AdminWarning = (): JSX.Element | null => {
  const isAdmin = useFlag('superads.is-admin');
  const inited = useComponentInitialized();
  const enabled = false && isAdmin && inited;

  const [workspace] = useWorkspace();
  const { workspaces, isLoading } = useUserWorkspaces({
    enabled
  });

  const workspaceBelongsToUser = workspaces.some((it) => it.workspace.id === workspace?.id);

  if (enabled && !isLoading && !workspaceBelongsToUser) {
    return (
      <div
        role='alert'
        className='h-6 w-full bg-accent-3 text-xs relative z-30 flex text-center items-center justify-center'
      >
        You're acting as an admin in the customer workspace. Be mindful of your actions.
      </div>
    );
  }

  return null;
};
