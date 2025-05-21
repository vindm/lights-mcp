import {
  AdBreakdownSpecsColumn,
  AxisAssignmentGroup
} from '#/packages/model/types/AdBreakdownModel';

type ColumnsDecl = (Partial<AdBreakdownSpecsColumn> | AdBreakdownSpecsColumn['propertyName'])[];

export type AxisDecl = {
  min?: number;
  max?: number;
  sides: AxisAssignmentGroup[];
  sideLabels?: string[];
  settings?: AxisDeclSettings | false;
  defaultColumns?: ColumnsDecl;
  requiredColumns?: ColumnsDecl;
};

export type AxisDeclSettings = {
  keys?: boolean | AxisDeclSettingsControlConfig;
  scale?: boolean;
  relative?: boolean;
  gridlines?: boolean;
  thumbnails?: boolean;
};

export type AxisDeclSettingsControlConfig = { value: string };
