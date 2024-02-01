import { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { initModelSpecs as baseInitModelSpecs } from './AdBreakdownModel/initModelSpecs';
import { useModelValue } from './AdBreakdownModel/useModelValue';
import { useModel } from './AdBreakdownModel/useModel';

const initModelSpecs = (specs?: Partial<AdBreakdownSpecs>): AdBreakdownSpecs => {
  const initValue = specs || {};

  return {
    ...baseInitModelSpecs({
      ...initValue,
      config: {
        ...(initValue.config || {}),
        selectedRows: undefined
      }
    })
  };
};

export function useAdDetailedBreakdownModel(id, modelData: any): AdBreakdownModel {
  const [modelValue, setModelValue] = useModelValue({
    modelData,
    initSpecs: initModelSpecs
  });

  return useModel({
    id,
    value: modelValue,
    setValue: setModelValue
  });
}
