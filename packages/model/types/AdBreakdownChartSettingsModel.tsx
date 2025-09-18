import { IAxisKeyOption } from '#/packages/model/hooks/AdBreakdownModel/visualization/config/createAxisKeyOptions';
import { AxisSettingsModelValue } from '#/packages/model/hooks/AdBreakdownModel/visualization/config/initVisualizationConfig';
import {
  AdBreakdownSpecsColumn,
  AdBreakdownSpecsVisualization,
  AxisAssignment,
  AxisAssignmentGroup
} from '#/packages/model/types/AdBreakdownModel';
import { VisualizationConfig } from '#/packages/model/visualizationsConfig';

export enum AxisScaleType {
  LINEAR = 'linear',
  LOG = 'log',
  CLUSTERED = 'clustered'
}

export interface YAxisConfig {
  keys: string[] | undefined;
  scale: AxisScaleType;
  relative: boolean | undefined;
  guidelines: boolean | undefined;
  thumbnails: boolean | undefined;
}

export enum GALLERY_CARDS_ORIENTATION {
  SQUARE = 'square',
  PORTRAIT = 'portrait'
}

export interface XAxisConfig {
  keys: string[] | undefined;
  scale: AxisScaleType;
  relative: boolean | undefined;
  guidelines: boolean | undefined;
  thumbnails: boolean | undefined;
  galleryCardsOrientation: GALLERY_CARDS_ORIENTATION;
  galleryThumbnails: boolean | undefined;
  numberAdsLoaded?: number;
  itemsPerRow?: number;
}

export interface SeriesAxisConfig {
  keys: string[] | undefined;
  scale: AxisScaleType;
  relative: boolean | undefined;
  guidelines: boolean | undefined;
  thumbnails: boolean | undefined;
  breakdownAxisOrientation?: 'vertical' | 'horizontal';
}

export interface AxisConfig {
  [AxisAssignment.Y]: Record<AxisAssignmentGroup, YAxisConfig>;
  [AxisAssignment.X]: Record<AxisAssignmentGroup, XAxisConfig>;
  [AxisAssignment.SERIES]: Record<AxisAssignmentGroup, SeriesAxisConfig>;
}

export interface AdBreakdownChartSettingsModel {
  modelValue: AxisSettingsModelValue;

  config: VisualizationConfig;

  axesSettings: Record<
    AxisAssignment,
    {
      columns: AdBreakdownSpecsColumn[];
      keyOptions: IAxisKeyOption[];
    }
  >;

  handleAxisSettingsChange: (
    axis: AxisAssignment,
    type: AxisAssignmentGroup,
    val: Partial<AxisConfig[AxisAssignment][AxisAssignmentGroup]>
  ) => void;

  handleVisualizationConfigChange: (
    visualizationConfig:
      | Partial<AdBreakdownSpecsVisualization['config']>
      | ((prev: AdBreakdownSpecsVisualization['config']) => AdBreakdownSpecsVisualization['config'])
  ) => void;
}
