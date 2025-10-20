import { useMemo } from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';

export const useEnhancedModelFields = (props) => {
  const { columns, adsAccountIds } = props;
  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const enhancedModelFieldsMap = useMemo(() => {
    const newMap = new Map(modelFieldsMap?.entries());

    columns.forEach((column) => {
      if (newMap.has(column.key)) {
        return;
      }

      newMap.set(column.key, {
        name: column.label,
        renderFormat: column.type,
        propertyName: column.key,
        visible: true
      });
    });

    return newMap;
  }, [columns, modelFieldsMap]);

  return enhancedModelFieldsMap;
};
