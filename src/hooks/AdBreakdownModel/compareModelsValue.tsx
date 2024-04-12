import { objectHash } from '#/packages/ui';

export const compareModelsValue = (modelValue1, modelValue2) => {
  console.log(modelValue1, modelValue2);

  Object.keys(modelValue1).forEach((key) => {
    if (key !== 'pagination' && objectHash(modelValue1[key]) !== objectHash(modelValue2[key])) {
      console.log(
        'changed specs',
        key,
        key === 'visualizations'
          ? modelValue1[key].BAR.columns
              .filter(
                (col, key2) =>
                  objectHash(modelValue1[key].BAR.columns[key2]) !==
                  objectHash(modelValue2[key].BAR.columns[key2])
              )
              .map((col, key2) => [
                objectHash(modelValue1[key].BAR.columns[key2]),
                objectHash(modelValue2[key].BAR.columns[key2]),
                modelValue1[key].BAR.columns[key2],
                modelValue2[key].BAR.columns[key2]
              ])
          : Array.isArray(modelValue1[key])
            ? modelValue1[key]
                .filter(
                  (col, key2) =>
                    objectHash(modelValue1[key][key2]) !== objectHash(modelValue2[key][key2])
                )
                .map((col, key2) => [modelValue1[key][key2], modelValue2[key][key2]])
            : Array.from(
                new Set([...Object.keys(modelValue1[key]), ...Object.keys(modelValue2[key])])
              )
                .filter(
                  (key2) =>
                    objectHash(modelValue1[key][key2]) !== objectHash(modelValue2[key][key2])
                )
                .map((key2) => [modelValue1[key][key2], modelValue2[key][key2]])
      );
    }
  });
};
