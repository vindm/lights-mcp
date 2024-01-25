import React from 'react';
import { SessionContext } from '../SessionContext';
import { Workspace } from '#/src/types/Workspace';

const useWorkspace = (): [Workspace | null, (workspace: Workspace | null) => void] => {
  const context = React.useContext(SessionContext);

  if (context === null) {
    throw new Error('useWorkspace must be used within a SessionProvider');
  }

  return [context.workspace, context.setWorkspace];
};
export { useWorkspace };
