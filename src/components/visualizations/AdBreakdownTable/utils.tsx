import React from 'react';
import { ModelField } from '#/src/types/ModelField';
import { AdBreakdownSpecs, AdBreakdownSpecsSort } from '#/src/types/AdBreakdownModel';

const checkboxSize = 30;
const defaultCellSize = 150;

export const getFieldDefaultColumnSize = (
  index: number,
  fields: ModelField[],
  parentWidth: number
) => {
  return index === 0
    ? Math.max(
        (COL_SIZES[fields[index].propertyName] || 350) + checkboxSize,
        parentWidth -
          2 -
          fields
            .slice(1)
            .reduce(
              (acc, f) => acc + (COL_SIZES[f.propertyName] || defaultCellSize) + checkboxSize,
              0
            )
      )
    : COL_SIZES[fields[index].propertyName]
      ? COL_SIZES[fields[index].propertyName] + checkboxSize
      : 150;
};

const normalizeSize = (size: number): number =>
  size === Number.MAX_SAFE_INTEGER ? defaultCellSize + checkboxSize : size;

export const getHeaderSize = (
  index: number,
  headers: { getSize: () => number }[],
  parentWidth: number
) => {
  const header = headers[index];
  const baseSize = normalizeSize(header.getSize());

  if (index === headers.length - 1) {
    return Math.max(
      baseSize,
      parentWidth -
        2 -
        headers.slice(0, headers.length - 1).reduce((sum, h) => sum + normalizeSize(h.getSize()), 0)
    );
  }

  return baseSize;
};

export const getCellSize = (
  index: number,
  cells: { column: { getSize: () => number } }[],
  parentWidth: number
) => {
  const cell = cells[index];
  const baseSize = normalizeSize(cell.column.getSize());

  if (index === cells.length - 1) {
    return Math.max(
      baseSize,
      parentWidth -
        2 -
        cells
          .slice(0, cells.length - 1)
          .reduce((sum, c) => sum + normalizeSize(c.column.getSize()), 0)
    );
  }

  return baseSize;
};

export const COL_SIZES = {
  adName: 200,
  adsetName: 350,
  landingPage: 350,
  campaignName: 200,
  videoAsset: 350,
  body: 350,
  title: 350,
  clicks: 84,
  comments: 92,
  cpc: 54,
  cpl: 61,
  cpm: 56,
  cppe: 60,
  cpplead: 69,
  cppurchase: 69,
  ctr: 54,
  impressions: 98,
  landingPageViews: 143,
  leadValue: 92,
  leads: 64,
  linkClicks: 89,
  postEngagements: 137,
  postReactions: 110,
  purchaseValue: 117,
  purchases: 89,
  reach: 91,
  roas: 127,
  spend: 115,
  video15sWatched: 136,
  video30sWatched: 139,
  videoP100Watched: 149,
  videoP25Watched: 141,
  videoP50Watched: 142,
  videoP75Watched: 141,
  videoP95Watched: 141,
  videoViews: 97
} as Record<string, number>;

export const CELL_PLACEHOLDER = 'LOADING';
export const buildPlaceholderDataFields = (fields: string[], count = 5): Partial<ModelField>[] =>
  fields.length
    ? fields.map((it) => ({
        propertyName: it
      }))
    : new Array(count).fill('').map((item, i) => ({
        propertyName: `placeholder_${i}`
      }));

export const getPlaceholderData = (dataFields: ModelField[], count: number) => {
  const cells = dataFields.reduce(
    (acc: Record<string, string>, field: ModelField) => ({
      ...acc,
      [field.propertyName]: CELL_PLACEHOLDER
    }),
    {}
  );

  return new Array(count).fill(cells);
};
export const getTableSortConfig = (model: AdBreakdownSpecs) => {
  const sort = Array.isArray(model.config.sort) ? model.config.sort : [model.config.sort];

  return sort.filter(Boolean).map((it) => ({ id: it.propertyName, desc: it.direction == 'DESC' }));
};
