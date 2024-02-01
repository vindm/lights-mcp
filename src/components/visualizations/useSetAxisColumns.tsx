import { useMemo, useState } from 'react';
import debounce from 'lodash/debounce';
import { MenuKey } from '#/packages/ui';
import { AdBreakdownModel, AxisAssignment } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const useSetAxisColumns = (
  model: AdBreakdownModel,
  selectedVisualization: ChartType,
  timeout = 1000
): [string[], (v: MenuKey[]) => void] => {
  const [selected, setSelected] = useState<string[]>(
    model
      .getAxisColumns(AxisAssignment.Y, selectedVisualization)
      .map((column) => column.propertyName)
  );

  const updateModel = useMemo(
    () => debounce((v) => model.setAxisColumns(v as string[], AxisAssignment.Y), timeout),
    [model.setAxisColumns]
  );

  const handleChange = (v: MenuKey[]) => {
    setSelected(v as string[]);
    updateModel(v as string[]);
  };

  return [selected, handleChange];
};
