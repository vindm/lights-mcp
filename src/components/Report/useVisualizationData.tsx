import { useEffect, useRef, useState } from 'react';
import { useGetQueryResult } from '#/src/api/datamodel';
import { AdBreakdownModel, ChartType } from '#/src/hooks/AdBreakdownModel';

export const useVisualizationData = (props: {
  model: AdBreakdownModel;
  defaultSelectedCount?: number;
}) => {
  const { model, defaultSelectedCount = 8 } = props;

  const [visualizedItems, setVisualizedItems] = useState<string[]>([]);
  const { data, isLoading } = useGetQueryResult(model, ChartType.TABLE);

  const lastResponseItems = useRef<string>('');

  useEffect(() => {
    const responseItems = data?.result.map((it) => it[model.modelData.breakdown]);

    if (responseItems && responseItems.join('') !== lastResponseItems.current) {
      lastResponseItems.current = responseItems.join('');

      const items = responseItems.slice(0, defaultSelectedCount);

      setVisualizedItems(items);
    }
  }, [data, model.modelData.breakdown]);

  return {
    data,
    isLoading,
    visualizedItems,
    setVisualizedItems
  };
};
