import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { ModelFieldsMap } from '#/src/hooks/AdBreakdownModel/useModel';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { Workspace } from '#/src/types/Workspace';

export const useModelValue = (props: {
  modelData: Partial<AdBreakdownSpecs> | undefined;
  modelFieldsMap?: ModelFieldsMap;
  initSpecs: (
    specs: Partial<AdBreakdownSpecs> | undefined,
    workspace: Workspace,
    modelFieldsMap?: ModelFieldsMap
  ) => AdBreakdownSpecs;
}): [AdBreakdownSpecs, Dispatch<SetStateAction<AdBreakdownSpecs>>] => {
  const { modelData, modelFieldsMap, initSpecs } = props;

  const workspace = useWorkspace()[0] as Workspace;

  const modelDataRef = useRef(modelData);

  const [modelValue, setModelValue] = useState<AdBreakdownSpecs>(
    initSpecs(modelData, workspace, modelFieldsMap)
  );

  useEffect(() => {
    if (!modelDataRef.current && modelData && modelFieldsMap) {
      modelDataRef.current = modelData;
      setModelValue(initSpecs(modelData, workspace, modelFieldsMap));
    }
  }, [modelData, workspace, modelFieldsMap]);

  return [modelValue, setModelValue];
};
