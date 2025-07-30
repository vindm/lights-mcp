import { useContext, useMemo } from 'react';
import { ChatWithDataContext } from '#/packages/ai-copilot/components/ChatWithDataContext';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';

export const useEnhancedModelFields = (props) => {
  const { adsAccountIds } = useContext(ChatWithDataContext);
  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const { columns } = props;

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
