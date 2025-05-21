import { AdBreakdownSpecsColumn } from '#/packages/model/types/AdBreakdownModel';
import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';

export const groupVisualizationColumnKeysByFormat = (props: {
  columns?: AdBreakdownSpecsColumn[];
  modelFieldsMap?: ModelFieldsMap;
}): {
  groupId: string;
  keys: string[];
  firstKey: string;
}[] => {
  const { columns, modelFieldsMap } = props;

  const order = new Set();

  const keyGroupsByFormat = (columns || []).reduce<Record<string, string[]>>((acc, col) => {
    const field = col?.customBreakdown
      ? { renderFormat: FieldRenderFormat.STRING, ...col }
      : modelFieldsMap?.get(col.propertyName);

    let groupId: string = field?.renderFormat || '';

    if (groupId === FieldRenderFormat.MONEY && field?.name.startsWith('Cost')) {
      groupId = groupId + '_cost';
    }

    order.add(groupId);

    return groupId
      ? {
          ...acc,
          [groupId]: [...(acc[groupId] || []), col?.propertyName]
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
