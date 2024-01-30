import { useEffect, useMemo, useRef, useState } from 'react';
import { objectHash } from '#/packages/ui';
import type { Workspace } from '#/src/types/Workspace';
import type { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { createModel } from './createModel';
import { buildModelSpecs } from './buildModelSpecs';

export function useAdBreakdownModel(
  id: string,
  modelData: Partial<AdBreakdownSpecs> | undefined,
  updateFunction?: (model: AdBreakdownSpecs) => void,
  buildSpecs = buildModelSpecs,
  createFunction = createModel
): AdBreakdownModel {
  const workspace = useWorkspace()[0] as Workspace;
  const modelDataRef = useRef(modelData);

  const [modelValue, setModelValue] = useState<AdBreakdownSpecs>(buildSpecs(modelData, workspace));

  const model = useMemo(() => createFunction(id, modelValue, setModelValue), [id, modelValue]);

  const currentHash = useMemo(
    () =>
      modelData &&
      objectHash({
        config: modelData.config,
        columns: modelData.columns,
        visualizations: modelData.visualizations
      }),
    [modelData]
  );

  useEffect(() => {
    if (!modelDataRef.current && modelData) {
      setModelValue(buildSpecs(modelData, workspace));
      modelDataRef.current = modelData;
    }
  }, [modelData, workspace]);

  useEffect(() => {
    if (!modelValue || !modelData) {
      return;
    }

    console.log(modelData.columns, modelValue.columns);

    if (
      currentHash ===
      objectHash({
        config: modelValue.config,
        columns: modelValue.columns,
        visualizations: modelValue.visualizations
      })
    ) {
      return;
    }

    updateFunction?.({
      config: modelValue.config,
      columns: modelValue.columns,
      visualizations: modelValue.visualizations
    });
  }, [modelValue]);

  return model;
}
