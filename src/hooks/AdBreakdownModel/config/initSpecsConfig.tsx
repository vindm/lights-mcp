import { InitModelContext } from '#/src/hooks/AdBreakdownModel/initModelSpecs';
import { modelDefaultSort } from '#/src/hooks/AdBreakdownModel/utils/modelDefaultSort';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { ModelField, ModelFieldType } from '#/src/types/ModelField';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';

export const initSpecsConfig = (
  value: Partial<AdBreakdownSpecs>,
  context: InitModelContext | undefined
) => {
  console.time('initSpecsConfig');
  const { workspace, modelFieldsMap } = context || {};
  const config = value.config || (value.config = {} as AdBreakdownSpecs['config']);

  config.breakdown =
    ((!modelFieldsMap || modelFieldsMap.has(config.breakdown)) && config.breakdown) ||
    (Array.from(modelFieldsMap || []) as [Breakdown, ModelField][]).find(
      ([propertyName, field]) => field.fieldType === ModelFieldType.DIMENSION && field.visible
    )?.[0] ||
    Breakdown.AD_NAME;

  config.selectedRows = config.selectedRows?.filter(Boolean) || undefined;
  config.selectedVisualization = config.selectedVisualization || (value ? ChartType.BAR : null);

  config.filters = (config.filters || []).filter((filter) =>
    filter.conditions.every(
      (condition) => !modelFieldsMap || modelFieldsMap.has(condition.propertyName)
    )
  );

  const sort = (config.sort || []).filter(
    (field) => !modelFieldsMap || modelFieldsMap.has(field.propertyName)
  );

  config.sort = sort?.length ? sort : modelDefaultSort;

  if (!config.period && !config.timeRangeType) {
    config.timeRangeType = TIME_RANGE_TYPE.LAST_14_DAYS;
    config.period = null;
  } else {
    config.timeRangeType = config.timeRangeType || TIME_RANGE_TYPE.CUSTOM;
    config.period = config.timeRangeType === TIME_RANGE_TYPE.CUSTOM ? config.period : null;
  }

  const adsAccountId = config.adsAccountId;

  config.adsAccountId =
    adsAccountId ||
    (workspace?.adsAccount.length
      ? [...workspace.adsAccount].sort((a, b) => {
          return a.adsAccountName > b.adsAccountName ? 1 : -1;
        })[0].id
      : undefined);
  console.timeEnd('initSpecsConfig');
};
