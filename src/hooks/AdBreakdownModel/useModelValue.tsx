import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useModelFields } from '#/packages/model-field/hooks/useModelFields';
import type { Workspace } from '#/packages/workspace/types/Workspace';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { InitModelContext } from '#/src/hooks/AdBreakdownModel/initModelSpecs';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

export const useModelValue = (props: {
  adsAccount: AdsAccount | undefined;
  modelData: Partial<AdBreakdownSpecs> | undefined;
  initSpecs: (
    specs: Partial<AdBreakdownSpecs> | undefined,
    context: InitModelContext
  ) => AdBreakdownSpecs;
}): [AdBreakdownSpecs, Dispatch<SetStateAction<AdBreakdownSpecs>>] => {
  const { modelData, adsAccount, initSpecs } = props;

  const workspace = useWorkspace()[0] as Workspace;
  const { modelFieldsMap } = useModelFields(adsAccount?.id);

  const modelDataRef = useRef(modelData);
  const workspaceRef = useRef(workspace);
  const modelFieldsMapRef = useRef(modelFieldsMap);

  const [modelValue, setModelValue] = useState<AdBreakdownSpecs>(() =>
    initSpecs(modelData, {
      adsAccount,
      workspace,
      modelFieldsMap
    })
  );

  useEffect(() => {
    if (workspaceRef.current !== workspace || modelFieldsMapRef.current !== modelFieldsMap)
      setModelValue((prev) =>
        initSpecs(prev, {
          adsAccount,
          workspace,
          modelFieldsMap
        })
      );
  }, [workspace, adsAccount, modelFieldsMap]);

  // call once if initial modelData is null
  useEffect(() => {
    if (!modelDataRef.current && modelData && modelFieldsMap) {
      modelDataRef.current = modelData;
      setModelValue(
        initSpecs(modelData, {
          adsAccount,
          workspace,
          modelFieldsMap
        })
      );
    }
  }, [modelData, workspace, adsAccount, modelFieldsMap]);

  return [modelValue, setModelValue];
};
