export const COLORS = [
  '#766AF0',
  '#FB523D',
  '#FB73BB',
  '#78DDE4',
  '#89CE75',
  '#367323',
  '#FED700',
  '#76C5E7',
  '#FF9494',
  '#FF7900'
];

export const getFieldDefaultColumnSize = (i, field, fields, parentWidth) =>
  i === 0
    ? Math.max(
        COL_SIZES[field.propertyName],
        parentWidth - 2 - fields.slice(1).reduce((acc, f) => acc + COL_SIZES[f.propertyName], 0)
      )
    : COL_SIZES[field.propertyName] || Number.MAX_SAFE_INTEGER;

export const getHeaderSize = (i, headerGroup, header, parentWidth) => {
  const baseSize =
    header.getSize() === Number.MAX_SAFE_INTEGER ? (i === 0 ? 350 : 150) : header.getSize();

  if (i === headerGroup.headers.length - 1) {
    return Math.max(
      baseSize,
      parentWidth -
        2 -
        headerGroup.headers
          .slice(0, headerGroup.headers.length - 1)
          .reduce((sum, h) => sum + h.getSize(), 0)
    );
  }

  return baseSize;
};

export const getCellSize = (i, row, cell, parentWidth) => {
  const baseSize =
    cell.column.getSize() === Number.MAX_SAFE_INTEGER
      ? i === 0
        ? 350
        : 150
      : cell.column.getSize();

  if (i === row.getVisibleCells().length - 1) {
    return Math.max(
      baseSize,
      parentWidth -
        2 -
        row
          .getVisibleCells()
          .slice(0, row.getVisibleCells().length - 1)
          .reduce((sum, h) => sum + h.column.getSize(), 0)
    );
  }

  return baseSize;
};

export const COL_SIZES = {
  adName: 350,
  adsetName: 350,
  landingPage: 350,
  campaignName: 350,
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

export const formatBreakdownLabel = (breakdown: string, label: string) =>
  breakdown === 'landingPage' ? (label || '').replace(/^(https?:\/\/)?(www.?)?/, '') : label;
