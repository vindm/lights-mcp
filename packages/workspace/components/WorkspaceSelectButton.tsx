import React from 'react';
import { Badge, Button } from '#/packages/ui';
import { Workspace } from '#/packages/workspace/types/Workspace';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

export const WorkspaceSelectButton: React.FC<{ workspace?: Workspace }> = (props) => {
  const { workspace } = props;
  const [currentWorkspace, setWorkSpace] = useWorkspace();

  return workspace?.id !== currentWorkspace?.id ? (
    <Button
      data-test-id={'select-workspace-btn'}
      color={'neutral'}
      weight={'outline'}
      onClick={() => {
        setWorkSpace(workspace);
      }}
    >
      Switch workspace
    </Button>
  ) : (
    <Badge color={'constructive'} className='rounded-full'>
      Active
    </Badge>
  );
};
