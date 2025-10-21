import { InitModelContext } from './initModelSpecs';
import { AdBreakdownSpecs, AdBreakdownSpecsLayoutMode } from '../../types/AdBreakdownModel';

export const initLayout = (value: Partial<AdBreakdownSpecs>, _context?: InitModelContext) => {
  const layout = value.layout || (value.layout = {} as AdBreakdownSpecs['layout']);

  if (!layout.mode) {
    layout.mode = AdBreakdownSpecsLayoutMode.FULL;
  }

  if (
    (typeof layout.chartSize === 'undefined' || layout.chartSize === 20) &&
    layout.mode === AdBreakdownSpecsLayoutMode.FULL
  ) {
    layout.chartSize = 420;
  }
};
