import { useEffect, useMemo, useRef, useState } from 'react';
import { Workspace } from '#/src/types/Workspace';
import {
  AdBreakdownModel,
  AdBreakdownModelValue,
  AdBreakdownStats
} from '#/src/types/AdBreakdownModel';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { create } from '#/src/hooks/AdBreakdownModel/create';
import { buildModelSpecs } from '#/src/hooks/AdBreakdownModel/buildModelSpecs';
import { objectHash, useWhyDidYouUpdate } from '#/packages/ui';

export function useAdBreakdownModel(
  id: string,
  updatedAt: number,
  modelData: Partial<AdBreakdownModelValue> | undefined,
  updateFunction?: (model: AdBreakdownStats) => void,
  buildSpecs = buildModelSpecs,
  createFunction = create
): AdBreakdownModel {
  const workspace = useWorkspace()[0] as Workspace;
  const initValue = buildSpecs(modelData, workspace);

  const [modelValue, setModelValue] = useState<AdBreakdownModelValue>(initValue);

  const modelDataRef = useRef(modelData);

  const model = useMemo(() => createFunction(modelValue, setModelValue), [modelValue]);

  useEffect(() => {
    if (!modelDataRef.current && modelData) {
      setModelValue(buildSpecs(modelData, workspace));
      modelDataRef.current = modelData;
    }
  }, [modelData, workspace]);

  useWhyDidYouUpdate('lol', {
    modelValue
  });

  useEffect(() => {
    if (!modelValue || !modelData) {
      return;
    }

    if (
      objectHash({
        config: modelValue.config,
        columns: modelValue.columns,
        visualizations: modelValue.visualizations
      }) ===
      objectHash({
        config: modelData.config,
        columns: modelData.columns,
        visualizations: modelData.visualizations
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

  return useMemo(() => ({ ...model, id, updatedAt }), [model, id, updatedAt]);
}
