import { useContext, useMemo } from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { UserPreferencesContext } from '#/src/libs/session/user/UserPreferencesProvider';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

export const useEnhancedModelFields = (props) => {
  const { adsAccount } = useWorkspace();
  const { adsAccountIds } = useContext(UserPreferencesContext);

  const finalAdsAccountIds = useMemo(() => {
    return adsAccountIds?.length ? adsAccountIds : adsAccount.map((acc) => acc.id);
  }, [adsAccountIds, adsAccount]);

  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(finalAdsAccountIds);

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
