import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';

export const groupVisualizationColumnKeysByFormat = (props: {
  keys?: string[];
  modelFieldsMap?: ModelFieldsMap;
}): {
  groupId: string;
  keys: string[];
  firstKey: string;
}[] => {
  const { keys, modelFieldsMap } = props;

  const order = new Set();

  const keyGroupsByFormat = (keys || []).reduce<Record<string, string[]>>((acc, key) => {
    const field = modelFieldsMap?.get(key);

    let groupId: string = field?.renderFormat || '';

    if (groupId === FieldRenderFormat.MONEY && field?.name.startsWith('Cost')) {
      groupId = groupId + '_cost';
    }

    order.add(groupId);

    return groupId
      ? {
          ...acc,
          [groupId]: [...(acc[groupId] || []), key]
        }
      : acc;
  }, {});

  const orderArr = Array.from(order);

  const result = Object.keys(keyGroupsByFormat)
    .sort((a, b) => (orderArr.indexOf(a) > orderArr.indexOf(b) ? 1 : -1))
    .map((groupId) => ({
      groupId,
      keys: keyGroupsByFormat[groupId],
      firstKey: keyGroupsByFormat[groupId][0]
    }));

  return result;
};
