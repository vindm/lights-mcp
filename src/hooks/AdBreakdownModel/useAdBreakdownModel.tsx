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
  const modelValueRef = useRef(modelValue);
  const [updating, setUpdating] = useState(false);

  const model = useMemo(() => createFunction(modelValue, setModelValue), [modelValue]);

  const updateModal = async (modelValue: AdBreakdownStats) => {
    setUpdating(true);
    await updateFunction?.({
      config: modelValue.config,
      columns: modelValue.columns,
      visualizations: modelValue.visualizations
    });
    setUpdating(false);
  };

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
    if (modelValue === modelValueRef.current) {
      return;
    }

    updateModal?.(modelValue);
    modelValueRef.current = modelValue;
  }, [modelValue]);

  return useMemo(() => ({ ...model, id, updating, updatedAt }), [model, id, updating, updatedAt]);
}
