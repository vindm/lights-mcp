import { useEffect, useState } from 'react';
import { useGetQueryResult } from '#/src/api/datamodel';
import { AdBreakdownModel, ChartType } from '#/src/hooks/AdBreakdownModel';

export const useVisualizationData = (props: { model: AdBreakdownModel }) => {
  const { model } = props;

  const [visualizedItems, setVisualizedItems] = useState<string[]>([]);
  const { data, isLoading } = useGetQueryResult(model, ChartType.TABLE);

  useEffect(() => {
    if (data?.result) {
      setVisualizedItems(data.result.slice(0, 8).map((it) => it[model.modelData.breakdown]));
    }
  }, [data, model.modelData.breakdown]);

  return {
    data,
    isLoading,
    visualizedItems,
    setVisualizedItems
  };
};
