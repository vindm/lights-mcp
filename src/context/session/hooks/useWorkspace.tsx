import React from 'react';
import { SessionContext } from '../SessionContext';
import { Workspace } from '../../../types/Workspace';

const useWorkspace = (): [Workspace | null, (workspace: Workspace | null) => void] => {
  const context = React.useContext(SessionContext);
  if (context === null) {
    throw new Error('useWorkspace must be used within a SessionProvider');
  }
  function setWorkspace(workspace: Workspace | null): void {
    context!.setWorkspace(workspace);
    if (workspace) {
      localStorage.setItem('workspaceId', workspace.id);
    }
  }
  return [context.workspace, setWorkspace];
};
export { useWorkspace };
