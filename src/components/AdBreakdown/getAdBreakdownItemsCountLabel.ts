import { pluralize } from '#/packages/ui';

export const getAdBreakdownItemsCountLabel = (data: Record<string, any>): string => {
  return `${data?.countAdId} ${pluralize(data?.countAdId, 'ad')}`;
};
