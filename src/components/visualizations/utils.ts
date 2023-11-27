import { ModelFields } from '#/src/api/datamodel';

export const getFieldDefaultColumnSize = (
  index: number,
  fields: ModelFields[],
  parentWidth: number
) => {
  return index === 0
    ? Math.max(
        COL_SIZES[fields[index].propertyName] || 350,
        parentWidth - 2 - fields.slice(1).reduce((acc, f) => acc + COL_SIZES[f.propertyName], 0)
      )
    : COL_SIZES[fields[index].propertyName] || Number.MAX_SAFE_INTEGER;
};

export const getHeaderSize = (
  index: number,
  headers: { getSize: () => number }[],
  parentWidth: number
) => {
  const header = headers[index];
  const baseSize = header.getSize() === Number.MAX_SAFE_INTEGER ? 150 : header.getSize();

  if (index === headers.length - 1) {
    return Math.max(
      baseSize,
      parentWidth -
        2 -
        headers.slice(0, headers.length - 1).reduce((sum, h) => sum + h.getSize(), 0)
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
  const baseSize = cell.column.getSize() === Number.MAX_SAFE_INTEGER ? 150 : cell.column.getSize();

  if (index === cells.length - 1) {
    return Math.max(
      baseSize,
      parentWidth -
        2 -
        cells.slice(0, cells.length - 1).reduce((sum, c) => sum + c.column.getSize(), 0)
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

export const COLORS = [
  '#766AF0',
  '#FB523D',
  '#FB73BB',
  '#89CE75',
  '#FED700',
  '#FF7900',
  '#FF9494',
  '#367323',
  '#78DDE4',
  '#76C5E7'
];

export const formatBreakdownLabel = (breakdown: string, label: string) =>
  breakdown === 'landingPage' ? formatURLLabel(label) : label;

export const formatURLLabel = (label: string) =>
  (label || '').replace(/^(https?:\/\/)?(www.?)?/, '');
