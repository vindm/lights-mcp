import { useState } from 'react';
import { useTableSubrowsModel } from '#/src/components/visualizations/AdBreakdownTable/useTableSubrowsModel';

export const useTableSubrows = (props) => {
  const { id, model } = props;

  const [expandedColumns, setExpandedColumns] = useState({});

  const subModel = useTableSubrowsModel({
    id,
    model
  });

  const secondaryBreakdown = subModel?.modelData.config.breakdowns;

  return {
    expandedColumns,
    setExpandedColumns,
    subModel,
    secondaryBreakdown
  };
};
