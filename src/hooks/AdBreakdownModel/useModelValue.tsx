import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';
import { useWhyDidYouUpdate } from '#/packages/ui';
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

  const [modelValue, setModelValue] = useState<AdBreakdownSpecs>(() =>
    initSpecs(modelData, {
      workspace,
      modelFieldsMap
    })
  );

  useEffect(() => {
    setModelValue((prev) =>
      initSpecs(prev, {
        workspace,
        modelFieldsMap
      })
    );
  }, [workspace, modelFieldsMap]);

  useEffect(() => {
    if (!modelDataRef.current && modelData) {
      modelDataRef.current = modelData;
      setModelValue(
        initSpecs(modelData, {
          workspace,
          modelFieldsMap
        })
      );
    }
  }, [modelData, workspace, modelFieldsMap]);

  return [modelValue, setModelValue];
};
