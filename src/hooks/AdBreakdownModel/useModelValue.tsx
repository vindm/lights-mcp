import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { InitModelContext } from '#/src/hooks/AdBreakdownModel/initModelSpecs';
import { useModelFields } from '#/src/hooks/useModelFields';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { Workspace } from '#/src/types/Workspace';

export const useModelValue = (props: {
  modelData: Partial<AdBreakdownSpecs> | undefined;
  initSpecs: (
    specs: Partial<AdBreakdownSpecs> | undefined,
    context: InitModelContext
  ) => AdBreakdownSpecs;
}): [AdBreakdownSpecs, Dispatch<SetStateAction<AdBreakdownSpecs>>] => {
  const { modelData, initSpecs } = props;

  const workspace = useWorkspace()[0] as Workspace;
  const { modelFieldsMap } = useModelFields(modelData?.config?.adsAccountId);

  const modelDataRef = useRef(modelData);
  const workspaceRef = useRef(workspace);
  const modelFieldsMapRef = useRef(modelFieldsMap);

  const [modelValue, setModelValue] = useState<AdBreakdownSpecs>(() =>
    initSpecs(modelData, {
      workspace,
      modelFieldsMap
    })
  );

  useEffect(() => {
    if (workspaceRef.current !== workspace || modelFieldsMapRef.current !== modelFieldsMap)
      setModelValue((prev) =>
        initSpecs(prev, {
          workspace,
          modelFieldsMap
        })
      );
  }, [workspace, modelFieldsMap]);

  // call once if initial modelData is null
  useEffect(() => {
    if (!modelDataRef.current && modelData && modelFieldsMap) {
      modelDataRef.current = modelData;
      setModelValue(
        initSpecs(modelData, {
          workspace,
          modelFieldsMap
        })
      );
    }
  }, [modelData, workspace, modelFieldsMap]);

  // useEffect(() => () => setModelValue({} as AdBreakdownSpecs), []);

  return [modelValue, setModelValue];
};
