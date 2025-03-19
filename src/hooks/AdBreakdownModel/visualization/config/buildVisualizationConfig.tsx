import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { visualizationsConfig } from '#/src/config/visualizationsConfig';
import { buildVisualizationAxisGroups } from '#/src/hooks/AdBreakdownModel/visualization/config/buildVisualizationAxisGroups';
import {
  AxisConfig,
  AxisScaleType,
  GALLERY_CARDS_ORIENTATION
} from '#/src/types/AdBreakdownChartSettingsModel';
import {
  AdBreakdownSpecsColumn,
  AxisAssignment,
  AxisAssignmentGroup
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

const getKeys = (
  keys?: string[],
  modelFieldsMap?: ModelFieldsMap,
  usedKeys: null | string[] = [],
  defaultValue?: string[]
): string[] => {
  const filtered = keys?.filter((key) => !modelFieldsMap || modelFieldsMap?.has(key));
  const finalKeys = filtered?.length ? filtered : defaultValue;

  return finalKeys?.filter((key) => !usedKeys?.includes(key)) || [];
};

export const buildVisualizationConfig = <T extends AxisConfig[AxisAssignment]>(props: {
  axis?: AxisAssignment;
  columns: AdBreakdownSpecsColumn[];
  axisConfig?: T;
  modelFieldsMap?: ModelFieldsMap;
  visualizationType: ChartType;
}): T | undefined => {
  const { visualizationType, axis = AxisAssignment.Y, axisConfig, columns, modelFieldsMap } = props;

  if (!modelFieldsMap) {
    return axisConfig;
  }

  const axes = Object.values(axisConfig || {}) as T[number][];

  const min = visualizationsConfig[visualizationType]?.axes[axis].min;
  const sides = visualizationsConfig[visualizationType]?.axes[axis].sides;
  const sidesCount = sides?.length || 0;

  const selectedAxes = axes
    // it's undefined when we can filter it out and just reuse its settings
    .filter((group) => Array.isArray(group.keys))
    .map((group) => {
      return {
        ...group,
        keys:
          group.keys?.filter((key) =>
            columns.some((c) => c.propertyName === key && c.axisAssignment === axis)
          ) || []
      };
    });

  const notSelectedAxes = buildVisualizationAxisGroups({
    axis,
    modelFieldsMap,
    columns: columns.filter(
      (c) =>
        c.axisAssignment === axis &&
        selectedAxes.every((group) => !(group.keys || []).includes(c.propertyName))
    )
  }).map(
    (group) =>
      ({
        keys: group.keys
      }) as Partial<T[AxisAssignmentGroup]>
  );

  const groupedKeys: Partial<T[AxisAssignmentGroup]>[] = [...selectedAxes, ...notSelectedAxes];

  let index = 0;
  const nextAxesConfig = groupedKeys.reduce<T>(
    (acc, axisGroup, i) => {
      const usedKeys: string[] =
        i > 0
          ? groupedKeys
              ?.slice(0, i)
              .map<string[]>((g) => g.keys || [])
              .flat()
              .filter(Boolean)
          : [];

      const keys: string[] = getKeys(axisGroup.keys, modelFieldsMap, usedKeys);

      if (!keys.length && (index >= sidesCount || (min || 0) > 0)) {
        return acc;
      }

      const groupConfig = (i === 0 ? axes[0] : axisGroup) as T[AxisAssignmentGroup] & {
        thumbnails?: boolean;
        relative?: boolean;
        galleryCardsOrientation?: GALLERY_CARDS_ORIENTATION;
        numberAdsLoaded?: number;
        itemsPerRow?: number;
      };

      const axisConfig: T[AxisAssignmentGroup] = {
        keys,
        scale: groupConfig?.scale ?? AxisScaleType.LINEAR,
        relative: groupConfig?.relative ?? false,
        guidelines: groupConfig?.guidelines ?? true,
        thumbnails: groupConfig?.thumbnails ?? true,
        galleryCardsOrientation:
          groupConfig?.galleryCardsOrientation ?? GALLERY_CARDS_ORIENTATION.SQUARE
      };

      if (groupConfig?.itemsPerRow) {
        axisConfig.itemsPerRow = groupConfig?.itemsPerRow;
      }

      if (groupConfig?.numberAdsLoaded) {
        axisConfig.numberAdsLoaded = groupConfig?.numberAdsLoaded;
      }

      return {
        ...acc,
        [index++]: axisConfig
      };
    },
    sides?.reduce((acc, side) => ({ ...acc, [side]: {} }), {}) as T
  );

  return nextAxesConfig;
};
