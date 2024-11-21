import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import SelectWorkspaceScreen from '#/packages/authentication/components/steps/SelectWorkspaceScreen';
import { WithUserAuthRequired } from '#/src/api/session/user';
import { getSessionWorkspace } from '#/src/api/session/workspace';
import { getQueryClient } from '#/src/utils/getQueryClient';
import SettingsModal from './SettingsModal';

const SettingsLayout = WithUserAuthRequired(async ({ children }: { children: React.ReactNode }) => {
  const queryClient = getQueryClient();
  const { workspace } = await getSessionWorkspace(queryClient);

  if (!workspace) {
    return (
      <HydrationBoundary state={dehydrate(queryClient)}>
        <SelectWorkspaceScreen />
      </HydrationBoundary>
    );
  }

  return <SettingsModal>{children}</SettingsModal>;
});

export default SettingsLayout;
