import { pluralize } from '#/packages/ui';

export const getAdBreakdownItemsCountLabel = (data: Record<string, any>): string => {
  return formatItemsCountLabel(data?.countAdId);
};
export const formatItemsCountLabel = (count: number, label = 'ad'): string => {
  return `${count} ${pluralize(count, label)}`;
};
