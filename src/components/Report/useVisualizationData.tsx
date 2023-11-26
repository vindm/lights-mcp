import { useEffect, useRef, useState } from 'react';
import { useGetQueryResult } from '#/src/api/datamodel';
import { AdBreakdownModel, ChartType } from '#/src/hooks/AdBreakdownModel';

export const useVisualizationData = (props: {
  model: AdBreakdownModel;
  defaultSelectedCount?: number;
}) => {
  const { model, defaultSelectedCount = 8 } = props;

  const [visualizedItems, setVisualizedItems] = useState<
    {
      title: string;
      countAdId: number;
    }[]
  >([]);
  const { data, isLoading } = useGetQueryResult(model, ChartType.TABLE);

  const lastResponseItems = useRef<string>('');

  useEffect(() => {
    const responseItems = data?.result.map((it) => ({
      title: it[model.modelData.breakdown],
      countAdId: it.countAdId
    }));

    if (
      responseItems &&
      responseItems.map((it) => it.title).join('') !== lastResponseItems.current
    ) {
      lastResponseItems.current = responseItems.map((it) => it.title).join('');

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
