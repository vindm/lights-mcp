import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { Workspace } from '#/src/types/Workspace';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';

export const useModelValue = (props: {
  modelData: Partial<AdBreakdownSpecs> | undefined;
  initSpecs: (specs?: Partial<AdBreakdownSpecs>, workspace?: Workspace) => AdBreakdownSpecs;
}): [AdBreakdownSpecs, Dispatch<SetStateAction<AdBreakdownSpecs>>] => {
  const { modelData, initSpecs } = props;

  const workspace = useWorkspace()[0] as Workspace;

  const modelDataRef = useRef(modelData);

  const [modelValue, setModelValue] = useState<AdBreakdownSpecs>(initSpecs(modelData, workspace));

  useEffect(() => {
    if (!modelDataRef.current && modelData) {
      setModelValue(initSpecs(modelData, workspace));
      modelDataRef.current = modelData;
    }
  }, [modelData, workspace]);

  return [modelValue, setModelValue];
};
